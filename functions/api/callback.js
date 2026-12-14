export async function onRequestGet({ env, request }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const response = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${url.origin}/api/callback`,
    }),
  });
  const data = await response.json();
  const status = data.access_token ? 'success' : 'error';
  const payload = data.access_token ? { token: data.access_token, provider: 'github' } : data;
  const html = `<!doctype html><script>
    const receive = (event) => {
      window.opener.postMessage('authorization:github:${status}:${JSON.stringify(payload)}', event.origin);
      window.removeEventListener('message', receive, false);
    };
    window.addEventListener('message', receive, false);
    window.opener.postMessage('authorizing:github', '*');
  </script>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
