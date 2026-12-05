// app/contact/page.tsx
export default function ContactPage() {
  return (
    <main className="grow w-full p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <section className="mb-6">
        <p className="text-lg text-gray-700 mb-2">
          Have questions about ProjectFlow? We&apos;d love to hear from you.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">Get in Touch</h2>
        <p>
          <strong>Email:</strong> support@projectflow.example.com
        </p>
        <p>
          <strong>Phone:</strong> +1 (555) 123-4567
        </p>
        <p>
          <strong>Office:</strong> 123 Tech Boulevard, Suite 400, San Francisco,
          CA
        </p>
      </section>
    </main>
  );
}
