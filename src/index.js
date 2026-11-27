
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // فحص تشغيل البوت
    if (request.method === "GET" && url.pathname === "/") {
      return new Response("Telegram Gold Analysis Bot PRO is running!");
    }

    // استقبال رسائل Telegram
    if (request.method === "POST" && url.pathname === "/webhook") {
      const secret = request.headers.get(
        "X-Telegram-Bot-Api-Secret-Token"
      );

      if (!env.TELEGRAM_WEBHOOK_SECRET || secret !== env.TELEGRAM_WEBHOOK_SECRET) {
        return new Response("Unauthorized", { status: 401 });
      }

      if (!env.TELEGRAM_BOT_TOKEN) {
        return new Response("Bot token is not configured", { status: 500 });
      }

      try {
        const update = await request.json();
        const message = update.message;
        const chatId = message?.chat?.id;
        const text = (message?.text || "").trim();

        if (!chatId) {
          return new Response("OK");
        }

        let reply;

        switch (text) {
          case "/start":
            reply =
              "أهلاً بك في Telegram Gold Analysis Bot PRO 🟡\n\n" +
              "بوت تحليل الذهب XAUUSD وفق استراتيجية 100 صفقة.\n\n" +
              "الأوامر المتاحة:\n" +
              "/start - بدء البوت\n" +
              "/help - المساعدة\n" +
              "/status - حالة البوت\n" +
              "/analyze - طلب تحليل\n\n" +
              "تنبيه: إشارات التداول غير مفعّلة حتى اكتمال إعداد محرك التحليل.";
            break;

          case "/help":
            reply =
              "📌 المساعدة\n\n" +
              "/start - بدء البوت\n" +
              "/status - حالة البوت\n" +
              "/analyze - طلب تحليل الذهب\n\n" +
              "البوت حالياً في مرحلة الإعداد.";
            break;

          case "/status":
            reply =
              "🟢 استقبال رسائل البوت جاهز.\n" +
              "📊 محرك تحليل XAUUSD قيد التجهيز.\n" +
              "⚠️ لا توجد إشارات تداول مفعّلة حالياً.";
            break;

          case "/analyze":
            reply =
              "🟡 طلب تحليل XAUUSD\n\n" +
              "محرك التحليل غير مفعّل بعد.\n" +
              "لن يتم إرسال إشارة BUY أو SELL قبل اكتمال شروط الاستراتيجية والتأكيد.";
            break;

          default:
            reply = "أهلاً بك 👋\nأرسل /start لعرض أوامر البوت.";
        }

        const telegramResponse = await fetch(
          `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              chat_id: chatId,
              text: reply
            })
          }
        );

        if (!telegramResponse.ok) {
          return new Response("Telegram send failed", { status: 502 });
        }

        return new Response("OK");

      } catch (error) {
        return new Response("Webhook error", { status: 500 });
      }
    }

    return new Response("Not Found", { status: 404 });
  }
};
