const credentials = [
  ['ISSA Certified', 'Personal Trainer'],
  ['PN1 Nutritionist', 'Nutrition coaching'],
  ['Texas State University', 'Exercise Sports Science & Coaching'],
] as const;

export function AboutCredentials() {
  return (
    <section className="bg-cyan-100 text-slate-950 dark:bg-cyan-950 dark:text-cyan-50">
      <div className="mx-auto grid max-w-7xl gap-9 px-6 py-16 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:py-24">
        <div>
          <h2 className="max-w-lg text-5xl font-semibold leading-[.95] tracking-tight sm:text-7xl">Credentials &amp; Coaching Range</h2>
          <p className="mt-5 max-w-md leading-7">Evidence-based coaching backed by education, certifications, and years of work across personal training, nutrition, and fitness leadership.</p>
          <dl className="mt-9 flex flex-wrap gap-x-7 gap-y-4">
            {[['5+', 'years certified'], ['100+', 'clients trained'], ['Local + online', 'coaching options']].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse"><dt className="text-sm">{label}</dt><dd className="text-2xl font-bold tracking-tight">{value}</dd></div>
            ))}
          </dl>
        </div>
        <div className="lg:pt-8">
          <h3 className="mb-3 font-serif text-2xl italic">Foundation</h3>
          <dl className="divide-y divide-current/20">
            {credentials.map(([title, detail]) => (
              <div key={title} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
                <dt className="text-lg font-semibold">{title}</dt><dd className="text-sm">{detail}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-7 font-serif text-2xl italic">Experience</h3>
          <p className="mt-2 max-w-lg leading-7">Personal Trainer · Boot Camp Leader · Outdoor Fitness Coach · Fitness Manager</p>
        </div>
      </div>
    </section>
  );
}
