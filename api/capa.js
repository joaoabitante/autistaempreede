module.exports = async function handler(req, res) {
  const id = req.query.id;
  if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{11}$/.test(id)) return res.status(400).end();
  try {
    const response = await fetch('https://i.ytimg.com/vi/'+id+'/hqdefault.jpg', {
      redirect: 'error', signal: AbortSignal.timeout(8000)
    });
    if (!response.ok || response.headers.get('content-type') !== 'image/jpeg') throw Error();
    const body = Buffer.from(await response.arrayBuffer());
    res.setHeader('Content-Type','image/jpeg');
    res.setHeader('Cache-Control','public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800');
    res.end(body);
  } catch {
    res.setHeader('Cache-Control','no-store');
    res.status(502).end();
  }
};
