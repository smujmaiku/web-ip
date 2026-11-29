import type { PageProps } from 'fresh';
import type { State } from '@/shared/fresh.ts';

export default function App({ Component }: PageProps<unknown, State>) {
	return (
		<html lang='en'>
			<head>
				<meta charset='utf-8' />
				<meta name='viewport' content='width=device-width, initial-scale=1.0' />
				<title>IP | Smuj Dot Dev</title>
			</head>
			<body>
				<Component />
			</body>
		</html>
	);
}
