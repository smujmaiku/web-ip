import { App as FreshApp, type Context, createDefine } from 'fresh';

export interface State {
	remoteIp?: string;
}

export type AppContext = Context<State>;
export const App = FreshApp<State>;
export const define = createDefine<State>();
