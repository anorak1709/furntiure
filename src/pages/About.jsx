export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3">Our story</p>
          <h1 className="font-display text-4xl lg:text-6xl font-light text-charcoal mb-6">About MAISON</h1>
          <p className="text-muted max-w-2xl mx-auto leading-relaxed">
            We believe your home should reflect who you are — not follow trends. Since 2018, we've been curating furniture and decor that stands the test of time, both in quality and design.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          <div className="text-center">
            <div className="w-12 h-12 border border-border rounded-full flex items-center justify-center mx-auto mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-taupe" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
            </div>
            <h3 className="font-display text-xl text-charcoal mb-3">Thoughtful Design</h3>
            <p className="text-sm text-muted leading-relaxed">Every piece is selected for its balance of form and function — beautiful objects that enhance daily life.</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 border border-border rounded-full flex items-center justify-center mx-auto mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-taupe" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <h3 className="font-display text-xl text-charcoal mb-3">Lasting Quality</h3>
            <p className="text-sm text-muted leading-relaxed">We partner with artisans who share our commitment to materials and craftsmanship that endure.</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 border border-border rounded-full flex items-center justify-center mx-auto mb-5">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-taupe" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
              </svg>
            </div>
            <h3 className="font-display text-xl text-charcoal mb-3">Mindful Living</h3>
            <p className="text-sm text-muted leading-relaxed">Less but better. We encourage intentional choices — buy fewer things, but make each one count.</p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 py-20 text-center">
          <h2 className="font-display text-3xl lg:text-4xl font-light text-charcoal mb-8 italic">Our Mission</h2>
          <p className="text-muted leading-relaxed text-lg mb-6">
            MAISON was born from a simple idea: everyone deserves a home that feels like a sanctuary. We bridge the gap between high design and everyday living, making thoughtfully crafted furniture accessible without compromising on aesthetics or quality.
          </p>
          <p className="text-muted leading-relaxed text-lg">
            Each piece in our collection is chosen not just for how it looks, but for how it makes you feel. Because at the end of the day, home isn't just a place — it's a feeling.
          </p>
        </div>
      </section>
    </div>
  );
}
