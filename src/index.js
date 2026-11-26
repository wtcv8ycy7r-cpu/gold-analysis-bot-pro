export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response("Telegram Gold Analysis Bot PRO is running!");
    }

    if (request.method === "POST" && url.pathname === "/webhook") {
      return new Response("OK");
    }

    return new Response("Not Found", { status: 404 });
  },
};
