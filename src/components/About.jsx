import Reveal from './Reveal'

const VALUES = [
  { icon: 'M4 7h16M4 12h16M4 17h10', title: 'Heavy cotton', text: '180 to 240 gsm, combed and pre-washed so it never shrinks on you.' },
  { icon: 'M12 3v18M5 10l7-7 7 7', title: 'Printed to order', text: 'Every graphic is screen-printed after you order it. No dead stock.' },
  { icon: 'M3 12a9 9 0 1 0 3-6.7M3 4v4h4', title: '30-day returns', text: 'Not right? Send it back within 30 days, return postage on us.' },
  { icon: 'M3 7h11v9H3zM14 10h4l3 3v3h-7', title: 'Free delivery', text: 'On every order over $60. Most orders arrive in 2 to 4 days.' },
]

export default function About() {
  return (
    <section className="section about" id="about">
      <Reveal className="about__story">
        <p className="eyebrow">About us</p>
        <h2>
          One rail, <em>no restocks.</em>
        </h2>
        <p>
          Off the Rail started as a single clothes rail and a handful of tees we actually wanted to wear. Every week
          we hang a small run of pieces. When they&rsquo;re gone, they&rsquo;re gone, and something new goes up.
        </p>
      </Reveal>
      <div className="values">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} className="value" delay={i * 90}>
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path d={v.icon} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
