import { AppContext } from "#/utils/ctx";
import { logger } from "#/utils/logger";
import { Bot } from "grammy";
import { initCommands } from "./commands";
import { initMenus } from "./menu";
import { initMiddlewares } from "./middlewares";

export async function startApp(app: Bot<AppContext>) {
  initMiddlewares(app);
  initMenus(app);
  await initCommands(app);

  app.start({
    onStart: () =>
      logger.success(`Успешный вход в бота: ${app.botInfo.first_name}`),
    allowed_updates: [
      "chat_member",
      "message",
      "callback_query",
      "my_chat_member",
    ],
  });
}
