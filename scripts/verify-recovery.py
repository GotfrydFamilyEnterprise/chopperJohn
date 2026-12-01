#!/usr/bin/env python3
"""Read-only recovery checks; never repairs or executes feature implementation."""
import argparse,hashlib,json,os,re,stat,subprocess,tarfile,tempfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
EV=ROOT/'docs/quality/recovery-evidence'
FIELDS=['Identity','Objective','Intent','Requirements','Acceptance criteria','Constraints','Dependencies','Status','Implementation','Affected artifacts','Decisions','Alternatives rejected','Validation','Remaining work','Known issues','Next action']
CLASSIFICATIONS={'NOT_STARTED','IN_PROGRESS','IMPLEMENTED_UNVERIFIED','VERIFIED_COMPLETE','PARTIALLY_COMPLETE','BLOCKED','SUPERSEDED'}
def git(root,*args,env=None):
 r=subprocess.run(['git','-C',str(root),*args],capture_output=True,env=env)
 if r.returncode:raise AssertionError(r.stderr.decode())
 return r.stdout
def digest(p):
 if p.is_symlink():return {'type':'symlink','target':os.readlink(p)}
 if not p.is_file():return {'type':'missing'}
 h=hashlib.sha256()
 with p.open('rb')as stream:
  for block in iter(lambda:stream.read(1024*1024),b''):h.update(block)
 return {'type':'file','sha256':h.hexdigest(),'bytes':p.stat().st_size,'mode':stat.S_IMODE(p.stat().st_mode)}
def sections(path):
 text=path.read_text();return {m.group(1):m.group(2)for m in re.finditer(r'^## ([A-Za-z0-9-]+)\n\n(.*?)(?=^## |\Z)',text,re.M|re.S)}
def check_fields(id,text):
 for field in FIELDS:
  matches=re.findall(r'^- \*\*'+re.escape(field)+r':\*\* (.+)$',text,re.M)
  assert len(matches)==1 and matches[0].strip(),f'{id}: missing/duplicate {field}'
 status=re.search(r'^- \*\*Status:\*\* (\w+)',text,re.M).group(1)
 assert status in CLASSIFICATIONS,(id,status)
 return status
def verify(strict=False,final=False):
 d=json.loads((ROOT/'.work-dag/dag.json').read_text());nodes=d['nodes'];assert d['root']in nodes and d['cursor']in nodes
 old=json.loads((EV/'dag-before.snapshot.json').read_text())
 assert d['history'][:len(old['history'])]==old['history'],'Original DAG history changed'
 for id,n in old['nodes'].items():
  now=nodes[id];assert now['title']==n['title']and now['parents']==n['parents']and now['trunk']==n['trunk'],f'Original identity/hierarchy changed: {id}'
  assert now['notes'][:len(n['notes'])]==n['notes'],f'Original notes replaced: {id}'
  assert set(n['outputs'])<=set(now['outputs']),f'Original outputs removed: {id}'
 def visit(id,stack):
  assert id not in stack,'Cycle: '+id
  for p in nodes[id]['parents']:assert p in nodes;visit(p,stack|{id})
 for id in nodes:visit(id,set())
 details=sections(ROOT/'.work-dag/node-context.md');assert set(nodes)==set(details),'DAG node/context coverage differs'
 statuses={id:check_fields(id,details[id])for id in nodes}
 for id,n in nodes.items():
  assert '.work-dag/node-context.md#'+id.lower()in n['outputs'],f'{id} missing direct detail output'
  for output in n['outputs']:
   path,_,anchor=output.partition('#');p=ROOT/path;assert p.exists(),f'Missing output {output}'
   if anchor and p.suffix=='.md':assert re.search(r'^## '+re.escape(anchor)+r'\s*$',p.read_text(),re.M|re.I),f'Missing anchor {output}'
 registry=json.loads((ROOT/'docs/project/roadmap-plan.json').read_text())
 cross=sections(ROOT/'docs/project/work-item-crosswalk.md')
 keys={'roadmap-'+i['key']for i in registry['items']}|{'v1-'+str(i).zfill(2)for i in range(1,14)}
 assert set(cross)==keys,'Existing subtask/context coverage differs'
 for id,text in cross.items():check_fields(id,text)
 assert all(any('docs/project/work-item-crosswalk.md#'+id==out for n in nodes.values()for out in n['outputs'])for id in keys),'Subtask not attached to existing tree'
 for item in registry['items']:
  for dep in item['depends_on']:assert 'roadmap-'+dep in cross,'Unknown historical dependency '+dep
 required=['AGENTS.md','CLAUDE.md','docs/token-efficient-workflow.md','docs/roadmap.md','docs/campaign/README.md','docs/project/recovery-checkpoint.md','docs/project/recovery-findings.md','docs/specs/requirements.md','docs/specs/acceptance.md','docs/specs/implementation-status.md','docs/specs/decisions.md','docs/specs/v1-helicopter-plan.md','docs/quality/recovery-evidence/workspace-before.json','docs/quality/recovery-evidence/issue48-files.json','docs/quality/recovery-evidence/issue48-working-changes.patch','docs/quality/recovery-evidence/capture-blocker-current.json','docs/quality/recovery-evidence/published-ci-summary.json','docs/quality/recovery-evidence/uncommitted-preservation.tar.gz']
 for p in required:assert (ROOT/p).exists(),'Missing '+p
 archive=EV/'uncommitted-preservation.tar.gz'
 expected_archive=json.loads((EV/'evidence-summary.json').read_text())['preservation_bundle']
 assert digest(archive)['sha256']==expected_archive['sha256'] and archive.stat().st_size==expected_archive['bytes'],'Preservation archive differs from recorded hash'
 with tarfile.open(archive,'r:gz')as bundle:
  members=bundle.getmembers();assert members,'Empty preservation archive'
  assert all(not Path(m.name).is_absolute()and '..'not in Path(m.name).parts for m in members),'Unsafe archive member path'
 checkpoint=(ROOT/'docs/project/recovery-checkpoint.md').read_text()
 for match in re.finditer(r'`([^`\n]+)`',checkpoint):
  value=match.group(1)
  if value.startswith(('docs/','.work-dag/','scripts/'))and ' 'not in value and (Path(value.partition('#')[0]).suffix or value.endswith('/')):
   path,_,anchor=value.partition('#');assert (ROOT/path).exists(),'Checkpoint broken reference '+value
 assert len(checkpoint)<=10000,'Checkpoint too large; reduce initial context'
 assert set(json.loads((ROOT/'docs/campaign/campaign.json').read_text())['levels'][i]['id']for i in range(2))=={'first-assault','ridgeline'}
 assert len(json.loads((ROOT/'docs/campaign/campaign.json').read_text())['levels'])==2,'Unplanned feature content during recovery'
 changed=git(ROOT,'diff','--name-only','d7101a8c3dbddc494a6914c77cee026dce4b1862').decode().splitlines()+[p.decode()for p in git(ROOT,'ls-files','--others','--exclude-standard','-z').split(b'\0')if p]
 assert not any(p.startswith(('docs/js/','tests/','tests-unit/','Assets/','Library/','ProjectSettings/'))or p.startswith('docs/')and p.endswith('.html')or p.startswith('docs/campaign/')and p.endswith('.json')for p in changed),'Feature source modified in recovery'
 with tempfile.TemporaryDirectory(prefix='chopper-recovery-index-')as tmp:
  env={**os.environ,'GIT_INDEX_FILE':str(Path(tmp)/'index')}
  git(ROOT,'read-tree','d7101a8c3dbddc494a6914c77cee026dce4b1862',env=env)
  git(ROOT,'apply','--cached','--check',str(EV/'issue48-working-changes.patch'),env=env)
 diag=json.loads((EV/'capture-blocker-current.json').read_text());assert diag['state']=='FAIL_KNOWN_BLOCKER' and len(diag['results'])==2,'Known blocker evidence mislabeled'
 baseline=json.loads((EV/'workspace-before.json').read_text())
 full=Path(baseline['backup_directory'])/'before.json'
 original_identity_available=full.exists()
 comparisons=[]
 for w in baseline['worktrees']:
  path=Path(w['path'])
  if not original_identity_available or not path.exists():
   comparisons.append({'path':w['path'],'state':'UNVERIFIED','reason':'original backup/worktree identity unavailable; an existing path may be a new clone'});continue
  assert git(path,'rev-parse','HEAD').decode().strip()==w['head'],'Original HEAD changed '+str(path)
  assert hashlib.sha256(git(path,'ls-files','--stage','-z')).hexdigest()==w['index_entries_sha256'],'Original index semantics changed '+str(path)
  for p,expected in w['dirty_files'].items():assert digest(path/p)==expected,'Original dirty/untracked content changed '+str(path/p)
  comparisons.append({'path':w['path'],'state':'PASS'})
 full_state='UNVERIFIED'
 if full.exists():
  complete=json.loads(full.read_text())
  for w in complete['worktrees']:
   for p,expected in w['files'].items():assert digest(Path(w['path'])/p)==expected,'Protected original changed '+w['path']+'/'+p
  for p,expected in complete['external_artifacts'].items():assert digest(Path('/workspace')/p)==expected,'Original external evidence changed '+p
  refs=dict(line.split(' ',1)[::-1]for line in complete['refs'].splitlines());current=dict(line.split(' ',1)[::-1]for line in git(Path(complete['worktrees'][0]['path']),'show-ref').decode().splitlines())
  for ref,sha in refs.items():assert current.get(ref)==sha,'Original ref moved '+ref
  full_state='PASS'
 if strict:assert full_state=='PASS'and all(c['state']=='PASS'for c in comparisons),'Strict preservation unavailable'
 if final:
  assert statuses['B8']=='VERIFIED_COMPLETE','Recovery node not complete'
  assert (EV/'independent-recovery-audit.md').exists(),'Fresh audit report missing'
 return {'structure':'PASS','dag_nodes':len(nodes),'enriched_existing_subtasks':len(cross),'fields_per_record':len(FIELDS),'checkpoint_characters':len(checkpoint),'checkpoint_words':len(checkpoint.split()),'patch_against_exact_base':'PASS','no_gameplay_diff':'PASS','original_worktrees':comparisons,'full_preservation':full_state,'known_feature_blocker':diag['state'],'status_classifications':statuses}
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--strict-preservation',action='store_true');p.add_argument('--final',action='store_true');a=p.parse_args()
 print(json.dumps(verify(a.strict_preservation,a.final),indent=2))
