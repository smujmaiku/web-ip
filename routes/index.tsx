import type { PageProps } from 'fresh';
import type { State } from '@/shared/fresh.ts';

export default function Home(props: PageProps<unknown, State>) {
	return (
		<main class='p-2'>
			{props.state.remoteIp}
		</main>
	);
}
