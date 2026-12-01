import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bhole Parvati MCP Server is running!");
});

app.post("/mcp", async (req, res) => {
  const server = new McpServer({
    name: "bhole-parvati",
    version: "1.0.0"
  });

  server.registerTool(
    "create_video",
    {
      description: "Create Bhole Parvati comedy video scenes",
      inputSchema: {
        idea: z.string()
      }
    },
    async ({ idea }) => ({
      content: [{
        type: "text",
        text: `Create 4 realistic live-action scenes, 10 seconds each, with Hindi dialogues and 9:16 format. Story: ${idea}`
      }]
    })
  );

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.listen(process.env.PORT || 3000, "0.0.0.0");
