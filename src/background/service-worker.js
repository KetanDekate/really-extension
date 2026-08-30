chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== 'REALLY_SEARCH_DEALS') return;
  (async () => {
    const product = message.product || {};
    const endpoint = 'https://yqtlwkivjngehyrmcvqu.supabase.co/functions/v1/really-intelligence';
    const session = await chrome.storage.local.get(['supabase_access_token']);
    const headers = {'Content-Type':'application/json'};
    if (session.supabase_access_token) headers.Authorization = `Bearer ${session.supabase_access_token}`;
    const response = await fetch(endpoint,{method:'POST',headers,body:JSON.stringify({action:'search_deals',product})});
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error || `Deal search failed (${response.status})`);
    if (sender.tab?.id) chrome.tabs.create({url: chrome.runtime.getURL(`src/popup/deals.html?data=${encodeURIComponent(JSON.stringify(data))}`)});
    sendResponse(data);
  })().catch(error => sendResponse({error:error.message}));
  return true;
});
