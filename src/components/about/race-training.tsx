import Image from 'next/image';
import { ContactButton } from '@/components/ui/contact-button';

const events = [
  ['5K, 10K, half marathon, and marathon', 'We’ll build your week around your race distance, with easy runs, time at your goal pace, and longer runs as you build endurance.'],
  ['Spartan', 'You might come off a hill and go straight into a carry or a climb. Trail running, grip strength, and time on obstacles prepare you for that switch.'],
  ['HYROX', 'Each of the eight 1 km runs leads into a workout station. Part of the challenge is finding your running rhythm again after a sled push or a set of burpee broad jumps.'],
] as const;

const racePhotos = [
  ['spartan-rings', 'Lane reaching for a ring on a Spartan obstacle course'],
  ['road-run', 'Lane running on a neighborhood street'],
  ['hyrox-finish', 'Lane at the HYROX finish board'],
  ['running-medal', 'Lane holding his finisher medal after a road race'],
  ['hyrox-pair', 'Lane and another racer at the HYROX finish board'],
  ['gym-training', 'Lane at a squat rack during training'],
  ['finish-medal', 'Lane with a medal in front of a race backdrop'],
] as const;

function RacePhoto({ photo }: { photo: (typeof racePhotos)[number] }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden [clip-path:polygon(9%_0,100%_0,100%_91%,91%_100%,0_100%,0_9%)]">
      <Image src={`/images/racing/${photo[0]}.jpg`} alt={photo[1]} fill
        sizes="(min-width: 1024px) 340px, (min-width: 640px) 32vw, 85vw"
        className={photo[0] === 'hyrox-pair' ? 'object-contain' : 'object-cover'} />
    </div>
  );
}

export function RaceTraining() {
  return (
    <section id="race-training" aria-labelledby="race-training-title" className="scroll-mt-20 bg-section-strong text-section-strong-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:px-10 md:grid-cols-2 md:gap-16 lg:py-20">
        <div>
          <h2 id="race-training-title" className="text-5xl font-semibold leading-none tracking-tight sm:text-7xl">Race training</h2>
          <p className="mt-5 max-w-md text-xl leading-8">
            I’ve run marathons, raced Spartan obstacle courses, and competed in HYROX.
            Whether you’re lining up for your first 5K or taking on a longer race, I can help you prepare.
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
        <div className="md:col-span-2">
          <div className="grid gap-4 sm:grid-cols-3">
            {racePhotos.slice(0, 3).map(photo => <RacePhoto key={photo[0]} photo={photo} />)}
          </div>
          <details className="mt-5">
            <summary className="w-fit cursor-pointer py-2 underline underline-offset-4">More race and training photos</summary>
            <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {racePhotos.slice(3).map(photo => <RacePhoto key={photo[0]} photo={photo} />)}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
