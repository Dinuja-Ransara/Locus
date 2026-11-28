import http from 'node:http';

const PORT = Number(process.env.MCP_SERVER_PORT || 3100);

interface JsonRpcRequest {
  jsonrpc: '2.0';
  id: string | number;
  method: string;
  params?: Record<string, unknown>;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/mcp') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      const rpc: JsonRpcRequest = JSON.parse(body || '{}');
      res.writeHead(200, { 'Content-Type': 'application/json' });

      switch (rpc.method) {
        case 'locus.get_assigned_task':
          res.end(
            JSON.stringify({
              jsonrpc: '2.0',
              id: rpc.id,
              result: {
                issueKey: 'LOC-42',
                title: '60fps Spatial Dependency Canvas Edge Router',
                gitBranch: 'feat/loc-42-spatial-edge-router',
                status: 'IN_PROGRESS',
              },
            })
          );
          break;
        case 'locus.fetch_spec_context':
          res.end(
            JSON.stringify({
              jsonrpc: '2.0',
              id: rpc.id,
              result: {
                specMarkdown: 'Render cubic bezier dependency edges with viewport culling up to 1,000 nodes.',
                targetFiles: ['apps/web/src/components/orbit/SpatialCanvas.tsx'],
              },
            })
          );
          break;
        default:
          res.end(
            JSON.stringify({
              jsonrpc: '2.0',
              id: rpc.id,
              error: { code: -32601, message: `Method not found: ${rpc.method}` },
            })
          );
      }
    });
    return;
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ service: 'locus-mcp-server', protocol: 'JSON-RPC 2.0', status: 'READY' }));
});

server.listen(PORT, () => {
  console.log(`[Locus MCP Server] Listening on http://localhost:${PORT}/mcp`);
});
