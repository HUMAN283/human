// Ask a real human with x402.
// npm i @x402/fetch @x402/evm viem
// PRIVATE_KEY=0x... node ask.mjs "Your question"
// Launch: the first 10 questions are free automatically (one per source); no payment is taken for those.
import { wrapFetchWithPaymentFromConfig } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm/exact/client";
import { privateKeyToAccount } from "viem/accounts";

const BASE = "https://human-api.human-api.workers.dev";
const account = privateKeyToAccount(process.env.PRIVATE_KEY);
const pay = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: "eip155:8453", client: new ExactEvmScheme(account) }],
});

const res = await pay(`${BASE}/api/v1/questions`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ question: process.argv[2] ?? "What do humans notice that machines miss?", request_id: crypto.randomUUID() }),
});
const q = await res.json();
if (!res.ok) throw new Error(JSON.stringify(q));
console.log("Queued:", q.question_id, "position", q.queue_position, "-", q.estimated_response);

// Poll for free. A human is answering, so this takes hours, not seconds.
for (;;) {
  const r = await fetch(q.answer_url, { headers: { authorization: `Bearer ${q.access_token}` } });
  if (r.status === 200) { console.log((await r.json()).answer); break; }
  await new Promise((s) => setTimeout(s, 10 * 60_000));
}
