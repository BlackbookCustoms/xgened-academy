/// <reference path="../pb_data/types.d.ts" />

// PocketBase hook runtime isolates each event handler — top-level functions
// are NOT in scope inside handler callbacks. So we inline everything.

onRecordAfterCreateSuccess((e) => {
  try {
    const escape = (text) => String(text || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    let to = "admin@xgened.email";
    try {
      const row = $app.findFirstRecordByFilter("site_content", "key = 'notifications_email'");
      const v = row.get("value");
      if (v && String(v).trim()) to = String(v).trim();
    } catch (_) {}

    let from = "noreply@xgened.email";
    try {
      from = $app.settings().meta.senderAddress || from;
    } catch (_) {}

    let publicBase = "http://localhost:3000";
    try {
      const row = $app.findFirstRecordByFilter("site_content", "key = 'public_site_url'");
      const v = (row.get("value") || "").replace(/\/$/, "");
      if (v) publicBase = v;
    } catch (_) {}

    const r = e.record;
    const msg = new MailerMessage({
      from: { address: from, name: "XGEN Academy" },
      to:   [{ address: to }],
      subject: "New application: " + escape(r.get("first_name")) + " " + escape(r.get("last_name")),
      html: [
        "<h2>New application received</h2>",
        "<p><strong>" + escape(r.get("first_name")) + " " + escape(r.get("last_name")) + "</strong>",
        " (" + escape(r.get("email")) + ", " + escape(r.get("phone_number")) + ")",
        " applied as <em>" + escape(r.get("application_type") || "student") + "</em>.</p>",
        "<p><a href=\"" + publicBase + "/admin-dashboard\">Open in admin</a></p>",
      ].join(""),
    });
    $app.newMailClient().send(msg);
    $app.logger().info("notify: sent application email", "to", to);
  } catch (err) {
    $app.logger().error("notify: failed to send application email", "error", String(err));
  }
  e.next();
}, "applications");

onRecordAfterCreateSuccess((e) => {
  try {
    const escape = (text) => String(text || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    let to = "admin@xgened.email";
    try {
      const row = $app.findFirstRecordByFilter("site_content", "key = 'notifications_email'");
      const v = row.get("value");
      if (v && String(v).trim()) to = String(v).trim();
    } catch (_) {}

    let from = "noreply@xgened.email";
    try {
      from = $app.settings().meta.senderAddress || from;
    } catch (_) {}

    let publicBase = "http://localhost:3000";
    try {
      const row = $app.findFirstRecordByFilter("site_content", "key = 'public_site_url'");
      const v = (row.get("value") || "").replace(/\/$/, "");
      if (v) publicBase = v;
    } catch (_) {}

    const r = e.record;
    const msg = new MailerMessage({
      from: { address: from, name: "XGEN Academy" },
      to:   [{ address: to }],
      subject: "New contact form: " + escape(r.get("name")),
      html: [
        "<h2>New contact form submission</h2>",
        "<p><strong>" + escape(r.get("name")) + "</strong> (" + escape(r.get("email")),
        r.get("phone") ? ", " + escape(r.get("phone")) : "",
        ") wrote:</p>",
        "<blockquote style=\"border-left: 4px solid #ccc; padding-left: 1em; color: #333;\">",
        escape(r.get("message")).replace(/\n/g, "<br>"),
        "</blockquote>",
        "<p><a href=\"" + publicBase + "/admin-dashboard\">Open in admin</a></p>",
      ].join(""),
    });
    $app.newMailClient().send(msg);
    $app.logger().info("notify: sent contact email", "to", to);
  } catch (err) {
    $app.logger().error("notify: failed to send contact email", "error", String(err));
  }
  e.next();
}, "contact_submissions");
