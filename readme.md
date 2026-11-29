# Web IP

Branding my own ip checker

Built with [Fresh](https://fresh.deno.dev), styled with
[Tailwind CSS](https://tailwindcss.com) and [daisyUI](https://daisyui.com),
served by Cloudflare Workers.

## Develop

The Deno version is pinned in `.dvmrc`. Use that version (for example with
`dvm use`), because CI and the Cloudflare build read the same file.

```sh
deno install        # install npm deps into node_modules
deno task dev       # Vite dev server with hot reload
deno task preview   # production build served by wrangler (workerd runtime)
```
