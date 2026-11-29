export function onRequestGet({ env }) {
  const token = env.MAPBOX_PUBLIC_TOKEN;
  if (!token || !token.startsWith('pk.')) {
    return new Response('Mapbox public token is not configured', { status: 503 });
  }
  return Response.json({ token }, { headers: { 'Cache-Control': 'no-store' } });
}
