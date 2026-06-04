export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Startup Equity Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Calculate Fair Equity Splits<br />
          <span className="text-[#58a6ff]">for Co-Founders</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Stop guessing. Our wizard weighs contributions, risk, time commitment, and expertise to suggest equity percentages — plus downloadable legal templates.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $5/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant access.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-4xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: '🧮', title: 'Smart Wizard', desc: 'Step-by-step inputs for every founder factor' },
          { icon: '⚖️', title: 'Weighted Scoring', desc: 'Contributions, risk, and time all factored in' },
          { icon: '📄', title: 'Legal Templates', desc: 'Download co-founder agreements instantly' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] text-xs font-bold uppercase tracking-widest mb-3">Pro Plan</p>
          <div className="text-5xl font-extrabold text-white mb-1">$5</div>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited equity calculations',
              'Multi-founder wizard (up to 6)',
              'Weighted scoring algorithm',
              'Downloadable legal templates',
              'Save & revisit calculations',
              'Email support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Start Free Trial
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">No credit card required to try</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the equity calculator work?',
              a: 'Our wizard collects inputs for each co-founder — including capital contributed, time commitment, idea origin, domain expertise, and risk tolerance — then applies a weighted scoring model to suggest fair equity percentages.',
            },
            {
              q: 'Are the legal templates legally binding?',
              a: 'The templates are professionally drafted co-founder agreement frameworks. We recommend having a lawyer review before signing, but they provide a solid, legally-informed starting point.',
            },
            {
              q: 'Can I change the equity split later?',
              a: 'Yes. You can run new calculations anytime and update your agreement. Many startups revisit equity as roles evolve — our tool makes it easy to recalculate and generate updated documents.',
            },
          ].map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Equity Split Calculator. All rights reserved.
      </footer>
    </main>
  )
}
