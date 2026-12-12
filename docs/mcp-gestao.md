# MCP privado da ReduzSim Gestão (prévia)

A rota /api/mcp usa HTTP com streaming no modo JSON sem sessão MCP persistente.
Não reutiliza cookies do painel, exportações do D1 nem credenciais Firebase.
Não está ativa por padrão. Sem credencial, conta e validade configuradas responde 404.
A credencial independente requer valor aleatório com no mínimo 32 bytes,
codificado em base64url e armazenado apenas no cliente em um cofre ou variável
protegida. O servidor recebe apenas o SHA-256 hexadecimal no secret
GESTAO_MCP_TOKEN_HASH, associado a GESTAO_MCP_USER (ID de uma conta já habilitada),
e GESTAO_MCP_TOKEN_EXPIRES_AT (ISO-8601, válido por até 31 dias).
GESTAO_MCP_WRITE=true habilita edições; desligue essa variável para só leitura.
Remova o hash para revogar imediatamente ou substitua-o para renovar.
Não guarde chaves em código, chat, arquivos .env versionados ou logs.

Ferramentas: listar obras/status, consultar card, editar dados básicos, incluir
anotação como Teresa, mudar etiquetas de status, marcar etapas de competências
já cadastradas e criar/editar tarefas não recorrentes vinculadas aos cards.
A escrita afeta um único card por chamada, exige sua versão atual e grava o
histórico e o log de sincronização numa transação. Sem exclusões, alterações de
usuário/financeiro, envio de mensagens, eSocial, guias ou pagamentos.

Antes de ativar: revisar permissões com o dono, usar um ambiente de homologação
com banco isolado e registros fictícios, testar com e sem Bearer e revisar
operações/gravações fora do conector. Valide a listagem local com:

    node --test test/gestao-mcp.test.mjs

No Codex, aponte um servidor Streamable HTTP para o endpoint privado homologado
e informe só o nome da variável do token no campo de autenticação. A criação
desse servidor local não a torna automaticamente uma ferramenta do Dot.