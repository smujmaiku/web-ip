import { staticFiles } from 'fresh';
import { App } from '@/shared/fresh.ts';

export const app = new App();

app.use(staticFiles());

app.fsRoutes();
