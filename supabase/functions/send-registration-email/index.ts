import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const ADMIN_EMAIL = "abdulnabi9257@gmail.com"; // Replace with where you want admin alerts
const FROM_EMAIL = "KARIES <onboarding@resend.dev>"; // Replace with noreply@karies.in once domain is verified

serve(async (req) => {
  try {
    const payload = await req.json();
    const record = payload.record;

    if (!record?.email) {
      return new Response(JSON.stringify({ error: "Missing email in record" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // 1. Confirmation email to the registered user
    const userEmailPromise = fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [record.email],
        subject: "Registration Successful - KARIES",
        html: `
          <h2>Welcome, ${record.full_name}!</h2>
          <p>Your registration has been received.</p>
          <p><strong>Email:</strong> ${record.email}<br/>
          <strong>Contact Number:</strong> ${record.contact_number}</p>
        `,
      }),
    });

    // 2. Notification email to your receiving inbox
    const adminEmailPromise = fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [ADMIN_EMAIL],
        subject: `New Registration: ${record.full_name}`,
        html: `
          <h3>New User Registered</h3>
          <ul>
            <li><strong>Name:</strong> ${record.full_name}</li>
            <li><strong>Gender:</strong> ${record.gender}</li>
            <li><strong>Contact Number:</strong> ${record.contact_number}</li>
            <li><strong>Email:</strong> ${record.email}</li>
            <li><strong>Date of Birth:</strong> ${record.date_of_birth}</li>
            <li><strong>Address:</strong> ${record.address}</li>
            <li><strong>Aadhaar Number:</strong> ${record.aadhaar_number}</li>
          </ul>
        `,
      }),
    });

    const [userRes, adminRes] = await Promise.all([userEmailPromise, adminEmailPromise]);
    const userData = await userRes.json();
    const adminData = await adminRes.json();

    return new Response(
      JSON.stringify({ userEmail: userData, adminEmail: adminData }),
      {
        status: userRes.ok && adminRes.ok ? 200 : 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});