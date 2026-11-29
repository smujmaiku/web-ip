import { type AppContext, define } from '@/shared/fresh.ts';

export function HomePage(ctx: AppContext) {
	const { remoteIp } = ctx.state;

	return (
		<main class='p-2'>
			{remoteIp}
		</main>
	);
}

export const handlers = define.handlers({
	GET: (ctx) => {
		const { isCurl, remoteIp } = ctx.state;

		if (isCurl) {
			return new Response(remoteIp || '');
		}

		return ctx.render(HomePage(ctx), { status: 200 });
	},
});
