export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
      <h1 className="text-4xl font-serif font-bold text-primary mb-8">About NEWSFLOW MY</h1>
      
      <div className="max-w-none text-charcoal">
        <p className="text-xl leading-relaxed font-medium text-gray-700 mb-8">
          Daily news. Straight to the point.
        </p>

        <p className="mb-6">
          NEWSFLOW MY is a straightforward daily news platform dedicated to covering Malaysia without the fluff. We believe in providing our readers with clear, concise, and credible information across general news, business, technology, and lifestyle categories.
        </p>

        <p className="mb-6">
          Our editorial approach prioritizes facts over sensationalism. Modeled after classic newspaper layouts, our digital platform offers a comfortable, distraction-free reading experience. No pop-ups, no convoluted dashboards—just the news you need to start your day.
        </p>

        <h2 className="text-2xl font-serif font-bold text-primary mt-12 mb-4">Contact Us</h2>
        <div className="bg-gray-50 p-6 border border-gray-100 rounded-sm">
          <p className="mb-2"><strong>General Inquiries:</strong> hello@newsflow.my</p>
          <p className="mb-2"><strong>Editorial Team:</strong> tips@newsflow.my</p>
          <p><strong>Advertising:</strong> ads@newsflow.my</p>
        </div>
      </div>
    </main>
  );
}
