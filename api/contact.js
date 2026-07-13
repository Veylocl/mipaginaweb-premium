export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, phone, type, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Faltan campos requeridos" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "RESEND_API_KEY no configurada" });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "onboarding@resend.dev",
        to: ["kevlowebcontacto@gmail.com"],
        subject: `Nuevo contacto Kevlo: ${name} - ${type || "Sin tipo"}`,
        html: `
          <h2>Nuevo contacto desde Kevlo</h2>
          <table style="border-collapse:collapse;width:100%;max-width:500px">
            <tr><td style="padding:8px;font-weight:600">Nombre</td><td style="padding:8px">${escape(name)}</td></tr>
            <tr><td style="padding:8px;font-weight:600">Email</td><td style="padding:8px">${escape(email)}</td></tr>
            ${phone ? `<tr><td style="padding:8px;font-weight:600">Teléfono</td><td style="padding:8px">${escape(phone)}</td></tr>` : ""}
            <tr><td style="padding:8px;font-weight:600">Tipo</td><td style="padding:8px">${escape(type || "No especificado")}</td></tr>
            <tr><td style="padding:8px;font-weight:600;vertical-align:top">Mensaje</td><td style="padding:8px">${escape(message)}</td></tr>
          </table>
        `,
        reply_to: email,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({ error: data.message || "Error al enviar", detail: data });
    }

    return res.status(200).json({ ok: true, id: data.id });
  } catch (err) {
    return res.status(500).json({ error: err.message, stack: err.stack });
  }
}

function escape(s) {
  if (typeof s !== "string") return "";
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

