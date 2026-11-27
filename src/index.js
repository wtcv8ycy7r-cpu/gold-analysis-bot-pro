
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response("Telegram Gold Analysis Bot PRO is running!");
    }

    if (request.method === "POST" && url.pathname === "/webhook") {
      const secret = request.headers.get(
        "X-Telegram-Bot-Api-Secret-Token"
      );

      if (secret !== env.TELEGRAM_WEBHOOK_SECRET) {
        return new Response("Unauthorized", { status: 401 });
      }

      try {
        const update = await request.json();
        const message = update.message;
        const chatId = message?.chat?.id;
        const text = message?.text || "";

        if (!chatId) {
          return new Response("OK");
        }

        let reply;

        if (text === "/start") {
          reply =
            "أهلاً بك في Telegram Gold Analysis Bot PRO 🟡\n\n" +
            "بوت تحليل الذهب XAUUSD وفق استراتيجية 100 صفقة.\n\n" +
            "الأوامر:\n" +
            "/start - بدء البوت\n" +
            "/help - المساعدة\n" +
            "/status - حالة البوت\n" +
            "/analyze - طلب تحليل\n\n" +
            "الإشارات ستكون بعد استكمال إعداد الاستراتيجية.";
        } else if (text === "/help") {
          reply = "استخدم /start لعرض أوامر البوت.";
        } else if (text === "/status") {
          reply = "البوت يعمل، ومحرك التحليل قيد التجهيز.";
        } else if (text === "/analyze") {
          reply = "تحليل الذهب غير مفعّل بعد. نجهز الاستراتيجية أولاً.";
        } else {
          reply = "أهلاً بك. أرسل /start لعرض الأوامر.";
        }

        await fetch(
          `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: chatId,
              text: reply
            })
          }
        );

        return new Response("OK");
      } catch (error) {
        return new Response("Webhook error", { status: 500 });
      }
    }

    return new Response("Not Found", { status: 404 });
  }
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response("Telegram Gold Analysis Bot PRO is running!");
    }

    if (request.method === "POST" && url.pathname === "/webhook") {
      const secret = request.headers.get(
        "X-Telegram-Bot-Api-Secret-Token"
      );

      if (secret !== env.TELEGRAM_WEBHOOK_SECRET) {
        return new Response("Unauthorized", { status: 401 });
      }

      try {
        const update = await request.json();
        const message = update.message;
        const chatId = message?.chat?.id;
        const text = message?.text || "";

        if (!chatId) {
          return new Response("OK");
        }

        let reply;

        if (text === "/start") {
          reply =
            "أهلاً بك في Telegram Gold Analysis Bot PRO 🟡\n\n" +
            "بوت تحليل الذهب XAUUSD وفق استراتيجية 100 صفقة.\n\n" +
            "الأوامر:\n" +
            "/start - بدء البوت\n" +
            "/help - المساعدة\n" +
            "/status - حالة البوت\n" +
            "/analyze - طلب تحليل\n\n" +
            "الإشارات ستكون بعد استكمال إعداد الاستراتيجية.";
        } else if (text === "/help") {
          reply = "استخدم /start لعرض أوامر البوت.";
        } else if (text === "/status") {
          reply = "البوت يعمل، ومحرك التحليل قيد التجهيز.";
        } else if (text === "/analyze") {
          reply = "تحليل الذهب غير مفعّل بعد. نجهز الاستراتيجية أولاً.";
        } else {
          reply = "أهلاً بك. أرسل /start لعرض الأوامر.";
        }

        await fetch(
          `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: chatId,
              text: reply
            })
          }
        );

        return new Response("OK");
      } catch (error) {
        return new Response("Webhook error", { status: 500 });
      }
    }

    return new Response("Not Found", { status: 404 });
  }
};
