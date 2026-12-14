export async function onRequestGet({ env, request }) {
  const url = new URL(request.url);
  const redirect = `${url.origin}/api/callback`;
  const params = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    redirect_uri: redirect,
    scope: 'public_repo',
  });
  return Response.redirect(`https://github.com/login/oauth/authorize?${params}`, 302);
}
