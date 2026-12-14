# SCRDamaia — site gratuito com administração

Arquitetura gratuita:
- GitHub guarda o site e as alterações.
- Cloudflare Pages publica o site.
- Decap CMS fornece a página `/admin/`, com entrada pela conta GitHub.
- Endereço inicial gratuito: `https://scrdamaia.pages.dev` (se estiver disponível).
- Domínio próprio é opcional e pago à parte.

## Publicação
1. Criar conta gratuita no GitHub.
2. Criar repositório público `scrdamaia-site` e enviar estes ficheiros.
3. Em `public/admin/config.yml`, trocar `MariaSambe` pelo utilizador real.
4. Criar conta gratuita na Cloudflare.
5. Cloudflare Pages > Create project > Connect to Git > escolher `scrdamaia-site`.
6. Build command: deixar vazio. Output directory: `public`.
7. Criar uma GitHub OAuth App:
   - Homepage URL: endereço Pages final
   - Callback URL: `https://ENDERECO-PAGES/api/callback`
8. Na Cloudflare Pages, adicionar secrets `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET`.
9. Abrir `https://ENDERECO-PAGES/admin/` e entrar com GitHub.

Cada alteração guardada no admin cria uma atualização no GitHub e a Cloudflare republica automaticamente.
