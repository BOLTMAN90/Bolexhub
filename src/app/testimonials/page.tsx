const testimonials = [
  {
    name: "Aisha Balogun",
    role: "Parent Shopper",
    gender: "female",
    quote:
      "I ordered the Kids Playwear Set and Colorblock Puffer for my son. The quality is excellent and the fit stayed perfect even after multiple washes.",
  },
  {
    name: "Daniel Okoro",
    role: "University Student",
    gender: "male",
    quote:
      "The Teen Varsity Track Jacket is now my favorite piece. It looks premium and the material feels strong, not thin like most online fashion buys.",
  },
  {
    name: "Mariam Adeyemi",
    role: "Young Professional",
    gender: "female",
    quote:
      "I bought the Youth Weekender Bomber and Tailored Poplin Shirt. Both arrived exactly as shown and gave me a clean, stylish look instantly.",
  },
  {
    name: "Tunde Afolayan",
    role: "Corporate Buyer",
    gender: "male",
    quote:
      "The Adult Merino Knit Cardigan and Wide Leg Trousers were worth every naira. The finishing and stitching quality made me trust the brand immediately.",
  },
  {
    name: "Kemi Ojo",
    role: "Repeat Customer",
    gender: "female",
    quote:
      "What I like most is consistency. Every item I have ordered from bolexhub, from tees to coats, has matched the description and delivered comfort.",
  },
];

export default function TestimonialsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <section className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-black/60">Trust & Reviews</p>
        <h1 className="text-4xl font-semibold tracking-tight text-black">Customer Testimonials</h1>
        <p className="mt-2 max-w-2xl text-black/70">
          Real feedback from customers who bought our clothing collections.
        </p>
        <p className="mt-4 inline-flex rounded-full border border-black/20 px-3 py-1 text-xs uppercase tracking-[0.15em] text-black/60">
          Verified style feedback
        </p>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="mb-4 flex items-center gap-3">
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-lg ${
                  testimonial.gender === "female"
                    ? "bg-rose-100 text-rose-700"
                    : "bg-sky-100 text-sky-700"
                }`}
                aria-label={`${testimonial.gender} avatar`}
              >
                {testimonial.gender === "female" ? "👩" : "👨"}
              </span>
              <div>
                <p className="font-semibold text-black">{testimonial.name}</p>
                <p className="text-sm text-black/60">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-black/80">"{testimonial.quote}"</p>
          </article>
        ))}
      </section>
    </main>
  );
}
