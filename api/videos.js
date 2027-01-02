const channel = 'UCvh6SCNAWNCpXXBF8l15O2Q';
const playlist = 'UU' + channel.slice(2);

async function read(url, options = {}) {
  const response = await fetch(url, {...options, signal: AbortSignal.timeout(6500)});
  if (!response.ok) throw Error('YouTube ' + response.status);
  return response.text();
}

function* values(node, key) {
  if (!node || typeof node !== 'object') return;
  if (Object.hasOwn(node,key)) yield node[key];
  for (const child of Object.values(node)) yield* values(child,key);
}

async function uploads() {
  const html = await read('https://www.youtube.com/playlist?list=' + playlist + '&hl=pt&gl=BR');
  const version = html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)?.[1];
  let page = JSON.parse(html.split('var ytInitialData = ')[1].split(';</script>')[0]);
  const expected = Number(values(page,'numVideosText').next().value?.runs?.[0]?.text?.replace(/\D/g,''));
  const items = new Map();
  for (let n=0; n<30; n++) {
    for (const video of values(page,'lockupViewModel')) {
      const id = video.contentId;
      const title = video.metadata?.lockupMetadataViewModel?.title?.content;
      if (!/^[\w-]{11}$/.test(id) || !title) continue;
      const duration = values(video.contentImage,'thumbnailBadgeViewModel').next().value?.text || '';
      items.set(id,[id,title.normalize('NFC').replace(/\s+/g,' ').trim(),duration]);
    }
    const token = [...values(page,'continuationCommand')].find(c=>c.token)?.token;
    if (!token || items.size===expected) break;
    const client = {clientName:'WEB',clientVersion:version,hl:'pt',gl:'BR'};
    page = JSON.parse(await read('https://www.youtube.com/youtubei/v1/browse?prettyPrint=false',{
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({context:{client},continuation:token})
    }));
  }
  if (!expected || items.size!==expected) throw Error('Playlist incompleta');
  return [...items.values()];
}

async function recent() {
  const xml = await read('https://www.youtube.com/feeds/videos.xml?channel_id='+channel);
  const rows = [];
  for (const [entry] of xml.matchAll(/<entry>[\s\S]*?<\/entry>/g)) {
    const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const raw = entry.match(/<title>(.*?)<\/title>/s)?.[1];
    if (!id || !raw || !entry.includes(channel)) continue;
    const title = raw.replace(/&(quot|apos|lt|gt|amp);/g,(_,k)=>({quot:'"',apos:"'",lt:'<',gt:'>',amp:'&'})[k]);
    rows.push([id,title,'',entry.includes('/shorts/'+id)]);
  }
  if (!rows.length) throw Error('Feed vazio');
  return rows;
}

module.exports = async function handler(req,res) {
  if (req.method!=='GET') return res.status(405).end();
  const [all,feed] = await Promise.allSettled([uploads(),recent()]);
  if (!all.value && !feed.value) return res.status(503).json({error:'YouTube indisponível'});
  res.setHeader('Cache-Control','public, max-age=60, s-maxage=3600, stale-while-revalidate=86400');
  res.json({full:all.value||null, recent:feed.value||[],checked:new Date().toISOString()});
};
