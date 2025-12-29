export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    // LISTAR TODAS AS NOTAS
    if (url.pathname === "/api/notas" && req.method === "GET") {
      const result = await env.DB.prepare("SELECT * FROM notas").all();
      return Response.json(result.results);
    }

    // CRIAR UMA NOVA NOTA
    if (url.pathname === "/api/notas" && req.method === "POST") {
      try {
        const body = await req.json();

        if (!body.titulo || !body.conteudo) {
          return new Response("Campos obrigatórios ausentes", { status: 400 });
        }

        const agora = new Date().toISOString();

        // Executa inserção
        const insert = await env.DB.prepare(
          "INSERT INTO notas (titulo, conteudo, criado_em) VALUES (?, ?, ?)"
        )
          .bind(body.titulo, body.conteudo, agora)
          .run();

        // Retorna o objeto criado
        return Response.json({
          id: insert.lastRowId,
          titulo: body.titulo,
          conteudo: body.conteudo,
          criado_em: agora
        });
      } catch (err) {
        return new Response("JSON inválido ou erro interno", { status: 500 });
      }
    }

    return new Response("Not found", { status: 404 });
  }
};