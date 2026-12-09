import Image from 'next/image';
import { ABOUT_STORY_ROWS } from '@/data/marketing';

export function AboutStory() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-24">
      <header className="max-w-xl">
        <h2 className="text-5xl font-semibold leading-none tracking-tight sm:text-7xl">My Story &amp; Mission</h2>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          From exercise sports science at Texas State to hands-on coaching, the journey behind Body By Bunch
          and my commitment to your fitness and nutrition goals.
        </p>
      </header>
      <div className="mt-12 grid items-start gap-y-14 md:grid-cols-[1.08fr_.92fr] md:gap-x-[12%]">
        {ABOUT_STORY_ROWS.map((row) => (
          <article key={row.title} className="odd:mr-6 even:ml-6 md:odd:mr-0 md:even:ml-0 md:even:pt-28">
            <div className={row.align === 'left' ? 'photo-sweep relative aspect-[5/4]' : 'photo-arch relative ml-auto aspect-[4/5] w-[85%]'}>
              <Image src={row.image} alt={row.alt} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover object-[50%_38%]" />
            </div>
            <h3 className="mt-6 max-w-md text-3xl font-semibold leading-none tracking-tight sm:text-4xl">{row.title}</h3>
            <p className="mt-4 max-w-lg leading-7 text-muted-foreground">{row.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
