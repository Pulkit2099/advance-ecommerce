export function Testimonials() {
  const testimonials = [
    { name: "Sarah J.", role: "Verified Buyer", content: "Amazing quality products and super fast shipping! Will definitely order again.", rating: 5 },
    { name: "Mike T.", role: "Regular Customer", content: "Best online shopping experience. Customer service is top notch.", rating: 5 },
    { name: "Lisa M.", role: "First-time Buyer", content: "Love the variety and prices. My go-to store for everything!", rating: 5 },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6 text-center">What Our Customers Say</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div key={i} className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex mb-2">
              {Array.from({ length: t.rating }).map((_, j) => (
                <span key={j}>⭐</span>
              ))}
            </div>
            <p className="text-muted-foreground mb-4">&ldquo;{t.content}&rdquo;</p>
            <div>
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-muted-foreground">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
