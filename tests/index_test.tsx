import { assert, assertEquals, assertStringIncludes } from '@std/assert';
import AppWrapper from '@/routes/_app.tsx';
import { HomePage } from '@/routes/index.tsx';
import { App } from '@/shared/fresh.ts';

// fsRoutes() needs the Vite build, so wire routes by hand
const handler = new App()
	.appWrapper(AppWrapper)
	.route('/', { component: HomePage })
	.handler();

Deno.test('GET / returns an HTML page', async () => {
	const res = await handler(new Request('http://localhost/'));
	assertEquals(res.status, 200);
	assertStringIncludes(res.headers.get('content-type') ?? '', 'text/html');
});

Deno.test('GET / has a non-empty title', async () => {
	const body = await (await handler(new Request('http://localhost/'))).text();
	const title = body.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
	assert(title.trim().length > 0, 'missing or empty <title>');
});
