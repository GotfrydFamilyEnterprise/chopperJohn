// CP-04: check the published Campaign page without interrupting a running sortie.
const versionMeta = 'meta[name="campaign-version"]';
const readVersion = root => root.querySelector(versionMeta)?.content;

function isNewer(candidate, current) {
 if (!/^\d+\.\d+\.\d+$/.test(candidate ?? '')) return false;
 const published = candidate.split('.').map(Number);
 const running = current.split('.').map(Number);
 const difference = published.findIndex((part, index) => part !== running[index]);
 return difference !== -1 && published[difference] > running[difference];
}

export function installCampaignUpdates() {
 const current = readVersion(document);
 if (!current) return;
 for (const label of document.querySelectorAll('[data-game-version]')) label.textContent = 'v' + current;
 const buttons = [...document.querySelectorAll('[data-campaign-update]')];
 const campaignUrl = new URL('./campaign.html', location.href);
 let checking = false;
 let latest;
 async function check() {
  if (checking || document.hidden) return;
  checking = true;
  try {
   const response = await fetch(campaignUrl, {cache: 'no-store'});
   if (!response.ok) throw new Error('Campaign release check failed');
   const version = readVersion(new DOMParser().parseFromString(await response.text(), 'text/html'));
   latest = isNewer(version, current) ? version : null;
  } catch {
   latest = null;
  } finally {
   checking = false;
   for (const button of buttons) {
    button.hidden = !latest;
    if (latest) button.textContent = 'Reload for v' + latest;
   }
  }
 }
 for (const button of buttons) button.onclick = () => {
  if (!latest) return;
  const next = new URL(location.href);
  next.searchParams.set('release', latest);
  location.replace(next);
 };
 addEventListener('pageshow', check);
 document.addEventListener('visibilitychange', check);
 check();
}
