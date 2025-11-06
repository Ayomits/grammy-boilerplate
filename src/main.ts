import { ConfigService } from "#/utils/config";
import { Bot } from "grammy";
import { AppContext } from "./utils/ctx";
import { startApp } from "./app/app";

const configService = ConfigService.create();

const app = new Bot<AppContext>(configService.getOrThrow("TOKEN"));

startApp(app);
