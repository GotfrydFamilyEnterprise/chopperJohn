// Uses the existing authenticated gh CLI normally; never reads or prints tokens.
import {readFileSync,writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const plan=JSON.parse(readFileSync('docs/project/roadmap-plan.json'));
const statePath='docs/project/github-state.json';
let state;try{state=JSON.parse(readFileSync(statePath));}catch{state={schemaVersion:1,repository:plan.repository,issues:{}};}
const save=()=>writeFileSync(statePath,JSON.stringify(state,null,2)+'\n');
let lastRequest=0;
function gh(args){
 const delay=1200-(Date.now()-lastRequest);if(delay>0)Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,delay);lastRequest=Date.now();
 const r=spawnSync('gh',args,{encoding:'utf8',timeout:30000,maxBuffer:4*1024*1024});
 if(r.status!==0)throw Error((r.stderr||r.error?.message||'gh command failed').slice(0,1800));return r.stdout.trim();
}
const api=(path,...args)=>JSON.parse(gh(['api',path,...args]));
function gql(query,variables={}){
 const args=['api','graphql','-f','query='+query];for(const[k,v]of Object.entries(variables))args.push('-f',k+'='+String(v));
 const r=JSON.parse(gh(args));if(r.errors)throw Error(JSON.stringify(r.errors));return r.data;
}
const all=[{key:'roadmap',release:'Delivery workflow',priority:'P1',area:'Delivery',stage:'Ready'},...plan.items];
const areas=[...new Set(plan.items.map(i=>i.area))];
function syncRepository(){
 if(!state.issues?.roadmap)throw Error('Create/checkpoint roadmap issues first.');
 const milestones=api('repos/'+plan.repository+'/milestones?state=all&per_page=100');state.milestones||={};
 for(const r of plan.releases){
  let m=milestones.find(m=>m.title===r.title);
  if(!m){m=api('repos/'+plan.repository+'/milestones','-X','POST','-f','title='+r.title,'-f','description='+r.description);milestones.push(m);}
  state.milestones[r.title]={number:m.number,url:m.html_url};save();
 }
 const definitions=[...plan.priorities.map((p,i)=>({name:'priority:'+p,color:['B60205','D93F0B','FBCA04'][i],description:p==='P0'?'Blocks the current release':p==='P1'?'Core work for target release':'Proposed improvement'})),...areas.map(a=>({name:'area:'+a.toLowerCase(),color:'1D76DB',description:a+' workstream'})),{name:'type:roadmap',color:'5319E7',description:'Roadmap tracking issue'}];
 const labels=api('repos/'+plan.repository+'/labels?per_page=100');
 for(const l of definitions)if(!labels.some(x=>x.name.toLowerCase()===l.name.toLowerCase()))api('repos/'+plan.repository+'/labels','-X','POST','-f','name='+l.name,'-f','color='+l.color,'-f','description='+l.description);
 for(const item of all){
  const issue=state.issues[item.key];if(!issue)throw Error('Missing checkpoint '+item.key);
  const live=api('repos/'+plan.repository+'/issues/'+issue.number),desired=item.key==='roadmap'?['type:roadmap','priority:P1','area:delivery']:['priority:'+item.priority,'area:'+item.area.toLowerCase()];
  const missing=desired.filter(l=>!live.labels.some(x=>x.name.toLowerCase()===l.toLowerCase()));
  if(missing.length||!live.milestone)gh(['issue','edit',String(issue.number),'--repo',plan.repository,...(missing.length?['--add-label',missing.join(',')]:[]),...(!live.milestone?['--milestone',item.release]:[])]);
 }
 state.repositorySyncedAt=new Date().toISOString();save();
}
function organization(){return gql('query($owner:String!){viewer{id login}organization(login:$owner){id projectsV2(first:100){nodes{id number title url closed}}}}',{owner:plan.owner});}
function projectNode(id){return gql('query($id:ID!){node(id:$id){...on ProjectV2{id number title url closed}}}',{id}).node;}
function createProject(ownerId){return gql('mutation($owner:ID!,$title:String!){createProjectV2(input:{ownerId:$owner,title:$title}){projectV2{id number title url}}}',{owner:ownerId,title:plan.projectTitle}).createProjectV2.projectV2;}
function syncProject(){
 const data=organization();if(!data.organization)throw Error('Repository organization unavailable.');
 let project=state.project?projectNode(state.project.id):null;
 if(!project){const exact=data.organization.projectsV2.nodes.filter(p=>p.title===plan.projectTitle&&!p.closed);if(exact.length>1)throw Error('Multiple matching projects; choose one in state manifest.');project=exact[0]||createProject(data.organization.id);state.projectOwner=plan.owner;}
 state.project=project;save();
 const owner=state.projectOwner||plan.owner;
 gql('mutation($id:ID!,$description:String!){updateProjectV2(input:{projectId:$id,shortDescription:$description}){projectV2{id}}}',{id:project.id,description:plan.projectDescription});
 if(owner===plan.owner){const repo=api('repos/'+plan.repository);gql('mutation($project:ID!,$repo:ID!){linkProjectV2ToRepository(input:{projectId:$project,repositoryId:$repo}){repository{id}}}',{project:project.id,repo:repo.node_id});state.repositoryLinked=true;save();}
 const fields=()=>gql('query($id:ID!){node(id:$id){...on ProjectV2{fields(first:100){nodes{...on ProjectV2Field{id name}...on ProjectV2SingleSelectField{id name options{id name}}}}}}}',{id:project.id}).node.fields.nodes;
 let fs=fields();for(const[name,options]of[['Stage',plan.stages],['Priority',plan.priorities],['Release',plan.releases.map(r=>r.title)],['Workstream',areas]])if(!fs.some(f=>f.name===name)){gh(['project','field-create',String(project.number),'--owner',owner,'--name',name,'--data-type','SINGLE_SELECT','--single-select-options',options.join(','),'--format','json']);fs=fields();}
 const items=gql('query($id:ID!){node(id:$id){...on ProjectV2{items(first:100){nodes{id content{...on Issue{url}...on PullRequest{url}}fieldValues(first:50){nodes{...on ProjectV2ItemFieldSingleSelectValue{name field{...on ProjectV2SingleSelectField{name}}}}}}}}}}',{id:project.id}).node.items.nodes;
 state.items||={};
 const entries=[...all.map(item=>({...item,url:state.issues[item.key].url})),{key:'pr14',url:'https://github.com/'+plan.repository+'/pull/14',release:plan.releases[0].title,priority:'P0',area:'Release',stage:'In review'}];
 for(const item of entries){
  let pi=items.find(x=>x.content?.url===item.url);
  if(!pi){pi=JSON.parse(gh(['project','item-add',String(project.number),'--owner',owner,'--url',item.url,'--format','json']));pi.fieldValues={nodes:[]};items.push(pi);}
  state.items[item.key]={id:pi.id,url:item.url};save();
  const values={Stage:item.stage,Priority:item.priority,Release:item.release,Workstream:item.area};
  const status=fs.find(f=>f.name==='Status');if(status){const target=['In progress','In review'].includes(item.stage)?'In Progress':'Todo',option=status.options?.find(o=>o.name.toLowerCase()===target.toLowerCase());if(option)values.Status=option.name;}
  for(const[name,value]of Object.entries(values)){
   const field=fs.find(f=>f.name===name),option=field?.options?.find(o=>o.name===value);if(!option||pi.fieldValues?.nodes.some(v=>v.field?.name===name&&v.name))continue;
   gh(['project','item-edit','--id',pi.id,'--project-id',project.id,'--field-id',field.id,'--single-select-option-id',option.id]);
  }
 }
 state.projectSyncedAt=new Date().toISOString();save();return project;
}
const action=process.argv[2]||'inspect';
try{
 if(action==='scopes'){const h=gh(['api','-i','user']);console.log(JSON.stringify({scopeHeaders:h.split('\n').filter(l=>/^x-(?:oauth-scopes|accepted-oauth-scopes):/i.test(l))}));}
 else if(action==='inspect'){const d=organization();console.log(JSON.stringify({authenticatedAs:d.viewer.login,ownerId:d.organization?.id,projects:d.organization?.projectsV2.nodes}));}
 else if(action==='repository'){syncRepository();console.log(JSON.stringify({issues:all.length,milestones:state.milestones,repositorySyncedAt:state.repositorySyncedAt}));}
 else if(action==='personal-project'){
  const d=gql('query{viewer{id login projectsV2(first:100){nodes{id number title url closed}}}}').viewer;
  const exact=d.projectsV2.nodes.filter(p=>p.title===plan.projectTitle&&!p.closed);if(exact.length>1)throw Error('Multiple matching personal projects.');
  state.project=exact[0]||createProject(d.id);state.projectOwner=d.login;state.repositoryLinked=false;save();console.log(JSON.stringify({project:state.project,owner:state.projectOwner,repositoryLinked:false}));
 }else if(action==='mark-access-blocked'){if(!api('repos/'+plan.repository+'/labels?per_page=100').some(l=>l.name==='blocked:access'))api('repos/'+plan.repository+'/labels','-X','POST','-f','name=blocked:access','-f','color=B60205','-f','description=Waiting for required external-service permissions');gh(['issue','edit',String(state.issues['issue-workflow'].number),'--repo',plan.repository,'--add-label','blocked:access']);console.log(JSON.stringify({blockedIssue:state.issues['issue-workflow']}));}
 else if(action==='verify-repository'){const failures=[];for(const item of all){const live=api('repos/'+plan.repository+'/issues/'+state.issues[item.key].number);if(live.milestone?.title!==item.release)failures.push('milestone:'+item.key);for(const label of['priority:'+item.priority,'area:'+item.area.toLowerCase()])if(!live.labels.some(l=>l.name===label))failures.push('label:'+item.key+':'+label);}if(failures.length)throw Error(JSON.stringify(failures));console.log(JSON.stringify({verifiedIssues:all.length,milestones:Object.keys(state.milestones||{}).length,failures}));}
 else if(action==='sync'){syncRepository();console.log(JSON.stringify({project:syncProject(),issues:all.length}));}
 else throw Error('Use inspect, scopes, repository, personal-project, verify-repository or sync.');
}catch(e){state.lastError={action,message:e.message,time:new Date().toISOString()};save();console.error(JSON.stringify({phase:action,error:e.message,checkpoint:statePath}));process.exitCode=1;}
