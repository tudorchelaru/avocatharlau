import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as sleep } from "node:timers/promises";

const host = "127.0.0.1";
const read = path => readFileSync(path, "utf8");
const services = JSON.parse(read("src/data/areas-content.json"));
const pages = [...read("dist/client/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const publicPaths = read("scripts/public-paths.txt").trim().split(/\s+/);
for (const path of publicPaths) assert(pages.includes("https://avocatharlau.ro" + path), path);
let linked = new Set();
for (const url of pages) {
  const path = new URL(url).pathname.slice(1);
  const html = read("dist/client/" + (path ? path + "/" : "") + "index.html");
  assert(html.includes('rel="canonical" href="' + url + '"'), url);
  for (const [image] of html.matchAll(/\/images\/[\w./-]+\.(?:avif|webp|jpe?g|png|svg)/gi)) {
    assert(existsSync("dist/client" + image), image);
  }
  if (services[path]) {
    assert(html.includes("FAQPage") && services[path].faq.length >= 3, url);
    for (const [, href] of html.matchAll(/href="(\/articole\/[^"]+)"/g)) linked.add(href);
  }
}
for (const url of pages.filter(u => u.includes("/articole/"))) assert(linked.has(new URL(url).pathname), url);

// The SMTP sink listens only on loopback and never forwards mail.
const messages = [];
const smtp = createServer(socket => {
  socket.setEncoding("utf8");
  socket.write("220 localhost ESMTP\r\n");
  let buffer = "", body = null;
  socket.on("data", chunk => {
    buffer += chunk;
    while (buffer.includes("\r\n")) {
      const end = buffer.indexOf("\r\n");
      const line = buffer.slice(0, end);
      buffer = buffer.slice(end + 2);
      if (body !== null) {
        if (line !== ".") { body += line + "\n"; continue; }
        messages.push(body);
        body = null;
        socket.write("250 OK\r\n");
      } else if (line.startsWith("EHLO")) socket.write("250-localhost\r\n250 AUTH PLAIN\r\n");
      else if (line.startsWith("AUTH PLAIN")) socket.write("235 OK\r\n");
      else if (line === "DATA") { body = ""; socket.write("354 Send data\r\n"); }
      else if (line === "QUIT") socket.end("221 Bye\r\n");
      else socket.write("250 OK\r\n");
    }
  });
});
async function listen(server) {
  server.listen(0, host);
  await once(server, "listening");
  return String(server.address().port);
}
const smtpPort = await listen(smtp);
const probe = createServer();
const port = await listen(probe);
probe.close();
const base = "http://" + host + ":" + port;
const app = spawn(process.execPath, ["dist/server/entry.mjs"], {
  stdio: "inherit",
  env: { HOST: host, PORT: port, NODE_ENV: "production", SMTP_HOST: host, SMTP_PORT: smtpPort,
    SMTP_USER: "local", SMTP_PASS: "local", SMTP_FROM: "from@example.invalid", CONTACT_TO: "to@example.invalid" },
});
try {
  for (let i = 0; i < 50; i++) {
    if (await fetch(base, {method: "HEAD"}).catch(() => null)) break;
    await sleep(100);
  }
  for (const url of pages) {
    const res = await fetch(base + new URL(url).pathname, {redirect:"manual"});
    assert.equal(res.status, 200, url);
    await res.body?.cancel();
  }
  assert.equal((await fetch(base + "/images/hero/sources/andreea-chelaru-5F8A4484.jpg")).status, 404);
  for (const slug of ["civil","penal"]) {
    const res = await fetch(base + "/avocat-drept-" + slug + "-harlau?q=1", {redirect:"manual"});
    assert.equal(res.status, 301);
    assert.equal(res.headers.get("location"), "/" + slug + "?q=1");
  }
  async function submit(fields, expected, json = true) {
    const body = new URLSearchParams({ name: "Test", message: "Verificare", ...fields });
    const res = await fetch(base + "/api/contact", {method:"POST", body, redirect:"manual",
      headers:{Origin:base, Accept:json ? "application/json" : "text/html"}});
    assert.equal(res.status, expected, await res.clone().text());
    if (json) assert.equal((await res.json()).ok, expected === 200);
    else assert.equal(res.headers.get("location"), "/contact?status=ok");
  }
  await submit({}, 400);
  await submit({email:"invalid"}, 400);
  await submit({phone:"abc"}, 400);
  await submit({website:"bot"}, 200);
  assert.equal(messages.length, 0);
  await submit({email:"test@example.invalid"}, 200);
  await submit({phone:"0744 000 000"}, 303, false);
  assert.equal(messages.length, 2);
  assert.match(messages[0], /Reply-To: test@example.invalid/i);
  assert.doesNotMatch(messages[1], /Reply-To:/i);
  console.log(pages.length, "pagini,", linked.size, "articole, FAQ, imagini, redirecționări și SMTP local OK");
} finally {
  app.kill();
  smtp.close();
}
