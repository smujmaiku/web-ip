import type { PageProps } from 'fresh';
import type { State } from '@/shared/fresh.ts';

export default function Home(props: PageProps<unknown, State>) {
	return (
		<main>
			{props.state.remoteIp}
		</main>
	);
}
