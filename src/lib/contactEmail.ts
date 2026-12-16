import { SITE } from "../data/site";

export type ContactData = { name: string; email: string; phone: string; message: string };

const burgundy = "#67373e";
const ink = "#202024";
const muted = "#686460";
const line = "#e5e0da";
const paper = "#f8f6f2";
const sans = "Arial, Helvetica, sans-serif";
const serif = "Georgia, 'Times New Roman', serif";
const wrap = "overflow-wrap:anywhere;word-break:break-word;";
const table = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function phoneDigits(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0")) return "40" + digits.slice(1);
  return digits;
}

function action(href: string, label: string, primary = false, channel = "phone") {
  const bg = primary ? burgundy : "#ffffff";
  return `<a class="${channel}" href="${esc(href)}" style="display:inline-block;margin:8px 8px 0 0;padding:0 18px;border:1px solid ${primary ? burgundy : "#cdbfc0"};border-radius:5px;background-color:${bg};color:${primary ? "#ffffff" : burgundy};font:600 14px/44px ${sans};text-decoration:none;text-align:center;white-space:nowrap;">${label}</a>`;
}

function contact(label: string, href: string, value: string) {
  return `<tr>
    <td width="74" valign="top" style="padding:4px 0;font:14px/22px ${sans};color:${muted};">${label}</td>
    <td style="padding:4px 0;font:15px/22px ${sans};${wrap}"><a href="${esc(href)}" style="color:${burgundy};text-decoration:underline;text-underline-offset:3px;">${esc(value)}</a></td>
  </tr>`;
}

export function buildContactEmail(data: ContactData, receivedAt = new Date()) {
  const timeZone = "Europe/Bucharest";
  const date = receivedAt.toLocaleDateString("ro-RO", { timeZone, dateStyle: "long" });
  const time = receivedAt.toLocaleTimeString("ro-RO", { timeZone, timeStyle: "short" });
  const digits = phoneDigits(data.phone);
  const mailto = "mailto:" + encodeURIComponent(data.email).replace("%40", "@");
  const subject = encodeURIComponent(`Re: Mesajul dumneavoastră către ${SITE.name}`);
  const actions = [
    data.email && action(`${mailto}?subject=${subject}`, "Răspunde prin email", true, "reply"),
    digits && action(`tel:+${digits}`, "Sună", !data.email),
    digits && action(`https://wa.me/${digits}`, "WhatsApp"),
  ].filter(Boolean).join("");

  const html = `<!doctype html>
<html lang="ro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>Mesaj nou de pe ${SITE.name}</title>
<style>
@media only screen and (max-width:520px) {
  .outer { padding:12px 8px !important; }
  .inset { padding-left:20px !important; padding-right:20px !important; }
  .stamp { display:none !important; }
  .mobile-date { display:block !important; max-height:none !important; margin-top:6px !important; }
  .sender { font-size:29px !important; line-height:35px !important; }
  .actions a { box-sizing:border-box !important; margin-right:0 !important; padding:0 !important; }
  .actions .reply { display:block !important; }
  .actions .phone { width:48% !important; }
  .actions .phone + .phone { margin-left:4% !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background-color:${paper};color:${ink};">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">Mesaj primit prin formularul de contact pe ${date}, la ${time}.</div>
<table ${table} width="100%" bgcolor="${paper}">
<tr><td class="outer" align="center" style="padding:30px 12px;">
  <!--[if mso]><table role="presentation" width="600"><tr><td><![endif]-->
  <table ${table} width="100%" bgcolor="#ffffff" style="max-width:600px;table-layout:fixed;border:1px solid ${line};border-top:3px solid ${burgundy};border-radius:5px;">
    <tr><td class="inset" style="padding:20px 34px;border-bottom:1px solid ${line};">
      <table ${table} width="100%">
        <tr>
          <td width="52" valign="middle"><img src="${SITE.url}/icon-192.png" alt="" width="44" height="44" style="display:block;border:0;"></td>
          <td valign="middle">
            <a href="${SITE.url}/" style="font:24px/28px ${serif};letter-spacing:-0.8px;color:${ink};text-decoration:none;">${SITE.name}</a>
            <div style="font:9px/14px ${sans};letter-spacing:1.1px;color:${ink};text-transform:uppercase;">${SITE.firm}</div>
          </td>
          <td class="stamp" align="right" valign="middle" style="color:${muted};font:13px/20px ${sans};">${date}<br>${time}</td>
        </tr>
      </table>
    </td></tr>
    <tr><td class="inset" style="padding:27px 34px 26px;${wrap}">
      <div style="font:14px/20px ${sans};color:${burgundy};">Mesaj de la</div>
      <h1 class="sender" style="margin:3px 0 0;font:normal 34px/41px ${serif};letter-spacing:-0.7px;color:${ink};">${esc(data.name)}</h1>
      <div class="mobile-date" style="display:none;max-height:0;overflow:hidden;mso-hide:all;font:13px/20px ${sans};color:${muted};">${date}, ${time}</div>
      <div style="margin-top:20px;font:16px/26px ${sans};color:${ink};">${esc(data.message).replace(/\r\n?|\n/g, "<br>")}</div>
    </td></tr>
    <tr><td class="inset" style="padding:0 34px 30px;">
      <div style="border-top:1px solid ${line};height:14px;font-size:0;line-height:0;">&nbsp;</div>
      <table ${table} width="100%" style="table-layout:fixed;">
        ${data.email ? contact("Email", mailto, data.email) : ""}
        ${digits ? contact("Telefon", "tel:+" + digits, data.phone) : ""}
      </table>
      <div class="actions" style="margin-top:12px;font-size:0;">${actions}</div>
    </td></tr>
  </table>
  <!--[if mso]></td></tr></table><![endif]-->
  <p style="margin:15px 0 0;color:${muted};font:12px/18px ${sans};">Trimis prin <a href="${SITE.url}/contact" style="color:${burgundy};text-decoration:underline;">formularul de contact</a> de pe ${SITE.name}</p>
</td></tr>
</table>
</body>
</html>`;

  const text = [
    `Mesaj de la ${data.name}`,
    `${date}, ${time}`,
    "",
    data.message,
    "",
    ...(data.email ? [`Email: ${data.email}`] : []),
    ...(data.phone ? [`Telefon: ${data.phone}`, `WhatsApp: https://wa.me/${digits}`] : []),
    "",
    `Trimis prin ${SITE.url}/contact`,
  ].join("\n");

  return { html, text };
}
