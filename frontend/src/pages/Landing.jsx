import { Link } from 'react-router'
import TokenBoard from '../components/TokenBoard.jsx'

const steps = [
  ['Book a slot', 'Pick a centre, a service and a time that suits you.'],
  ['Get your token', 'Check in and receive a digital token on your phone.'],
  ['Track and arrive', 'Watch the queue move and walk in when your turn is near.'],
]

const features = [
  ['Live queue position', 'See who is being served and how many are ahead of you.'],
  ['Estimated waiting time', 'A prediction built from queue length, counters and past service data.'],
  ['Quieter slot suggestions', 'Find the times that are usually less crowded.'],
  ['Turn alerts', 'Get notified as your turn approaches.'],
  ['Multiple counters', 'Staff call the next token from their own counter.'],
  ['Admin insights', 'Track peak hours, service times and daily volume.'],
]

const categories = ['Hospitals', 'Diagnostic centres', 'Banks', 'Colleges', 'Government offices']

const benefits = [
  ['For customers', ['Less time standing in line', 'Book ahead from your phone', 'Know roughly when to arrive']],
  ['For service centres', ['Calmer waiting areas', 'Clear counter-wise workflow', 'Data to plan staffing']],
]

function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {children}
    </section>
  )
}

export default function Landing() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Your turn, without the waiting line.
          </h1>
          <p className="mt-4 max-w-md text-lg text-ink/70">
            Book appointments, get a digital token and follow your place in the queue in real time.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 font-medium">
            <Link to="/register" className="rounded-lg bg-brand px-6 py-3 text-white hover:bg-brand-dark">Get started</Link>
            <Link to="/login" className="rounded-lg border border-ink/20 px-6 py-3 hover:bg-ink/5">Log in</Link>
          </div>
        </div>
        <TokenBoard />
      </section>

      <Section id="how" title="How it works">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-t-4 border-brand pt-4">
              <span className="font-mono text-sm text-brand">Step {i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-ink/70">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="features" title="Features">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, text]) => (
            <li key={title} className="rounded-xl border border-ink/10 bg-white p-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-ink/70">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="services" title="Where it works">
        <ul className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <li key={c} className="rounded-full border border-brand/30 bg-brand/5 px-4 py-2 text-sm font-medium">{c}</li>
          ))}
        </ul>
      </Section>

      <Section id="benefits" title="Benefits">
        <div className="grid gap-6 md:grid-cols-2">
          {benefits.map(([who, items]) => (
            <div key={who}>
              <h3 className="font-semibold text-brand">{who}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/80">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
