export async function onRequest() {
  const upstream = 'https://raw.githubusercontent.com/qq2276031538-lgtm/preferred-sub-generator/main/public/ip.txt';
  const res = await fetch(upstream, { cf: { cacheTtl: 300 } });
  if (!res.ok) return new Response('ip list unavailable', { status: 502 });
  return new Response(await res.text(), {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
}
