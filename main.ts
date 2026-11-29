import { staticFiles } from 'fresh';
import { App } from '@/shared/fresh.ts';

export const app = new App();

app.use(staticFiles());
app.use((ctx) => {
	ctx.state.isCurl = /^curl[/]/i.test(ctx.req.headers.get('user-agent') || '');
	ctx.state.remoteIp = ['cf-connecting-ip', 'x-forwarded-for'].reduce(
		(t, h) => t || ctx.req.headers.get(h)?.split(',')[0].trim(),
		undefined as string | undefined,
	);
	return ctx.next();
});

app.fsRoutes();
