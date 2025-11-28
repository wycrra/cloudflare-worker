export default {
  async fetch(request, env, ctx) {
    return new Response(`
      <!DOCTYPE html>
      <html>
        <body>
          <h1>从GitHub仓库部署的Worker页面</h1>
        </body>
      </html>
    `, {
      headers: { "Content-Type": "text/html;charset=UTF-8" }
    });
  }
};
