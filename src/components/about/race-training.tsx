import { ContactButton } from '@/components/ui/contact-button';

const events = [
  ['Marathon', 'The challenge is holding a pace for 26.2 miles. Long runs, easy miles, and recovery each have a place in the training week.'],
  ['Spartan', 'You might come off a hill and go straight into a carry or a climb. Trail running, grip strength, and time on obstacles prepare you for that switch.'],
  ['HYROX', 'Each of the eight 1 km runs leads into a workout station. Part of the challenge is finding your running rhythm again after a sled push or a set of burpee broad jumps.'],
] as const;

export function RaceTraining() {
  return (
    <section id="race-training" aria-labelledby="race-training-title" className="scroll-mt-20 bg-section-strong text-section-strong-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:px-10 md:grid-cols-2 md:gap-16 lg:py-20">
        <div>
          <h2 id="race-training-title" className="text-5xl font-semibold leading-none tracking-tight sm:text-7xl">Race training</h2>
          <p className="mt-5 max-w-md text-xl leading-8">
            I’ve run marathons, raced Spartan obstacle courses, and competed in HYROX.
            If you’re getting ready for one of those races, I can coach you through the training.
          </p>
          <p className="mt-4 max-w-md leading-7">Tell me which race you have in mind, when it is, and what your training looks like right now.</p>
          <ContactButton className="mt-6 min-h-11 rounded-full bg-cyan-200 px-6 text-slate-950 hover:bg-cyan-100">Talk to Lane about your race</ContactButton>
        </div>
        <dl className="divide-y divide-current/25">
          {events.map(([name, description]) => (
            <div key={name} className="py-5 first:pt-0 last:pb-0">
              <dt className="text-3xl font-semibold">{name}</dt>
              <dd className="mt-1 max-w-md leading-7">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
