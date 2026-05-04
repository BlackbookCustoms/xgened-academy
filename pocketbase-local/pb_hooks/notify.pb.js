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

// Application status change → email the applicant
onRecordAfterUpdateSuccess((e) => {
  try {
    const escape = (text) => String(text || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const r = e.record;
    const oldStatus = String(r.original().get("status") || "").toLowerCase();
    const newStatus = String(r.get("status") || "").toLowerCase();
    if (oldStatus === newStatus) { e.next(); return; }

    const applicantEmail = r.get("email");
    if (!applicantEmail) { e.next(); return; }

    let from = "noreply@xgened.email";
    try { from = $app.settings().meta.senderAddress || from; } catch (_) {}

    const firstName = r.get("first_name") || "there";
    const templates = {
      accepted: {
        subject: "Your XGEN Academy application has been accepted! 🎉",
        body: "<h2>Congratulations, " + escape(firstName) + "!</h2>" +
              "<p>Your application to XGEN Academy has been <strong>accepted</strong>. " +
              "Our team will be in touch shortly with next steps.</p>" +
              "<p>Welcome aboard.<br>— XGEN Academy</p>",
      },
      rejected: {
        subject: "Update on your XGEN Academy application",
        body: "<p>Hi " + escape(firstName) + ",</p>" +
              "<p>Thank you for your interest in XGEN Academy. After careful review, we are " +
              "unable to move forward with your application at this time. We wish you the " +
              "very best in your career journey.</p><p>— XGEN Academy</p>",
      },
      reviewing: {
        subject: "Your XGEN Academy application is under review",
        body: "<p>Hi " + escape(firstName) + ",</p>" +
              "<p>Just a quick note: your application has moved to the <strong>review</strong> " +
              "stage. Our team is taking a closer look. You'll hear from us with a decision soon.</p>" +
              "<p>— XGEN Academy</p>",
      },
    };
    const t = templates[newStatus];
    if (!t) { e.next(); return; }

    const msg = new MailerMessage({
      from: { address: from, name: "XGEN Academy" },
      to:   [{ address: applicantEmail }],
      subject: t.subject,
      html: t.body,
    });
    $app.newMailClient().send(msg);
    $app.logger().info("notify: sent applicant status email", "to", applicantEmail, "status", newStatus);
  } catch (err) {
    $app.logger().error("notify: failed to send applicant status email", "error", String(err));
  }
  e.next();
}, "applications");
