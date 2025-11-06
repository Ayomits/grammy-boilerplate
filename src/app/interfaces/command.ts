import { AppContext } from "#/utils/ctx";

export type AppCommand = (ctx: AppContext) => any | Promise<any>;
