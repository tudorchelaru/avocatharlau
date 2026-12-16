const env = process.env;
const missing = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"].filter(key => !env[key]?.trim());
const port = Number(env.SMTP_PORT || 587);
if (!Number.isInteger(port) || port < 1 || port > 65535) missing.push("SMTP_PORT");
for (const key of ["SMTP_FROM", "CONTACT_TO"]) {
  if (env[key] && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(env[key])) missing.push(key);
}
if (missing.length) {
  console.error("Variabile lipsă sau invalide:", missing.join(", "));
  process.exitCode = 1;
} else {
  console.log("Configurare SMTP prezentă. Conectarea și livrarea nu au fost testate.");
}
