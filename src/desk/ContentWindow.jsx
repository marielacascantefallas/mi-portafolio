import { useSearchParams } from 'react-router-dom'
import { shownBrands as brands } from '../data/content'
import { useRouteWindow } from './Windows'

// Content Strategy: social media and campaign work by brand. Opens from the
// fan of posts in the middle of the desk and shrinks back into it.
export default function ContentWindow() {
  const { ref, lights, zoomed } = useRouteWindow('content')
  const [params, setParams] = useSearchParams()
  const brand = brands.find((b) => b.slug === params.get('brand')) || brands[0]
  const pick = (slug) => {
    const next = new URLSearchParams(params)
    next.set('brand', slug)
    setParams(next, { replace: true })
  }

  return (
    <section ref={ref} className={`win big studio${zoomed ? ' is-zoomed' : ''}`} aria-labelledby="studio-title">
      <div className="win__bar">
        {lights}
        <p className="win__title" aria-hidden="true">
          Content Strategy
        </p>
      </div>
      <div className="studio__grid">
        <aside className="studio__aside">
          <h1 id="studio-title" className="studio__title">
            Content Strategy
          </h1>
          <p className="studio__intro">
            Social media and campaign work: content pieces, ads and the strategy behind them, brand by brand.
          </p>
          <p className="win__label" id="brands-label">
            Brands
          </p>
          <ul className="studio__brands" aria-labelledby="brands-label">
            {brands.map((b) => (
              <li key={b.slug}>
                <button type="button" aria-current={b.slug === brand.slug ? 'true' : undefined} onClick={() => pick(b.slug)}>
                  <img src={b.rows[0][0].thumb} alt="" width="40" height="50" />
                  <span>
                    {b.name}
                    <small>{b.platforms}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <div className="studio__main" tabIndex={0} aria-label={`${brand.name} content`}>
          {brand.slug === 'gexp-software' ? <GexpCampaign brand={brand} /> : brand.story ? <BrandStory brand={brand} /> : <Collage brand={brand} />}
        </div>
      </div>
    </section>
  )
}

function Collage({ brand }) {
  return (
    <div className="studio__collage">
      {brand.rows.map((row, i) => (
        <div className="studio__row" key={i}>
          {row.map((p) => (
            <figure key={p.src} style={{ flexGrow: p.w / p.h }}>
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
            </figure>
          ))}
        </div>
      ))}
    </div>
  )
}

/* ----- Any brand with a short write-up in data/content.js ----- */

function BrandStory({ brand }) {
  const s = brand.story
  return (
    <article className="studio__case">
      <header className="studio__head">
        <p className="studio__eyebrow">{s.eyebrow}</p>
        <h2 className="studio__lead">{s.lead}</h2>
        <dl className="studio__meta">
          {s.meta.map(([dt, dd]) => (
            <div key={dt}>
              <dt>{dt}</dt>
              <dd>{dd}</dd>
            </div>
          ))}
        </dl>
      </header>
      <Collage brand={brand} />
      {s.stats && (
        <dl className="studio__stats">
          {s.stats.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {s.sections.map((sec) => (
        <Section key={sec.label} label={sec.label} title={sec.title}>
          {sec.paras?.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {sec.list && (
            <ul className="studio__pairs">
              {sec.list.map(([strong, text]) => (
                <li key={strong}>
                  <strong>{strong}</strong> {text}
                </li>
              ))}
            </ul>
          )}
          {sec.table && <Table head={sec.table.head} rows={sec.table.rows} />}
          {sec.note && <p className="studio__note">{sec.note}</p>}
        </Section>
      ))}
    </article>
  )
}

/* ----- GEXP Software: December 2021 campaign ----- */

const FUNNEL = [
  ['Conversations', 232, 150, 'target 150'],
  ['Qualified leads', 118, 70, '51% of conversations'],
  ['Booked calls', 36, 30, '31% of qualified leads'],
  ['Calls held', 27, 22, '75% attendance'],
  ['Websites sold', 5, 4, '19% close rate'],
]

const KPIS = [
  ['Accounts reached', '8,600', '80,000', '142,300', '+78%'],
  ['New Instagram followers', '12', '250', '472', '+89%'],
  ['Engagement by reach', '0.6%', '1.2%', '2.1%', '+0.9 pts'],
  ['Conversations started', '9', '150', '232', '+55%'],
  ['Qualified leads', 'n/a', '70', '118', '+69%'],
  ['Booked calls', '1', '30', '36', '+20%'],
  ['Calls held', '1', '22', '27', '+23%'],
  ['Websites sold', '0', '4', '5', '+25%'],
  ['Revenue', '$0', '$12,000', '$16,600', '+38%'],
  ['Cost per conversation (ads)', 'n/a', '$3.00', '$2.50', '17% lower'],
  ['Cost per booked call', 'n/a', '$20.00', '$16.67', '17% lower'],
  ['Return on ad spend', 'n/a', '20x', '27.7x', '+38%'],
]

function Table({ head, rows, numeric = [] }) {
  return (
    <div className="studio__table-wrap">
      <table className="studio__table">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={h} scope="col" className={numeric.includes(i) ? 'is-num' : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row">
                    {c}
                  </th>
                ) : (
                  <td key={i} className={numeric.includes(i) ? 'is-num' : undefined}>
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Section({ label, title, children }) {
  return (
    <section className="studio__sec">
      <h3 className="win__label">{label}</h3>
      <div>
        {title && <h4 className="studio__h">{title}</h4>}
        {children}
      </div>
    </section>
  )
}

function GexpCampaign({ brand }) {
  return (
    <article className="studio__case">
      <header className="studio__head">
        <p className="studio__eyebrow">GEXP Software · Instagram and Facebook campaign</p>
        <h2 className="studio__lead">
          Content, ads and a sales process built to turn an Instagram and Facebook account into a channel that brings
          in clients.
        </h2>
        <dl className="studio__meta">
          <div>
            <dt>Period</dt>
            <dd>December 2021</dd>
          </div>
          <div>
            <dt>Channels</dt>
            <dd>Instagram and Facebook</dd>
          </div>
          <div>
            <dt>Ad budget</dt>
            <dd>$600</dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>Strategy, content, paid ads, DM replies and lead qualification, scheduling, CRM and reports</dd>
          </div>
        </dl>
      </header>

      <Collage brand={brand} />

      <Section label="The brand" title="A software and web design agency in Costa Rica">
        <p>
          GEXP Software builds websites and online stores, web and mobile apps, MVPs, custom software with AI
          automation, and UX/UI design for local and international clients, with more than 600 websites delivered.
        </p>
        <p>
          The goal of the campaign was to convey trust and closeness, bring more people to the website and get more
          potential clients to reach out.
        </p>
      </Section>

      <Section label="Starting point" title="What the account looked like in November 2021">
        <Table
          head={['Indicator', 'Value', 'Reading']}
          numeric={[1]}
          rows={[
            ['Instagram followers', '2,140', 'Small account, almost no growth'],
            ['Facebook followers', '1,320', 'Barely active page'],
            ['Monthly Instagram reach', '8,600', 'Content did not reach beyond current followers'],
            ['Engagement by reach', '0.6%', 'Below the tech sector average'],
            ['Posts per month', '8', 'No calendar or content pillars'],
            ['Sales messages by DM', '9', 'No reply or follow-up process'],
            ['Sales calls from social media', '1', 'No way to book a call'],
            ['Sales from social media', '0', 'No tracking or CRM'],
          ]}
        />
        <ul className="studio__pairs">
          <li>
            <strong>Unclear message.</strong> The account did not say what GEXP sells or who it is for.
          </li>
          <li>
            <strong>No call to action.</strong> Posts did not ask for anything, so nobody wrote.
          </li>
          <li>
            <strong>No sales process.</strong> Incoming messages were not qualified or recorded.
          </li>
          <li>
            <strong>No tracking.</strong> No pixel, UTMs or events on the website.
          </li>
        </ul>
      </Section>

      <Section label="Objective" title="30 booked calls and 4 website sales in one month">
        <p>
          Generate 30 booked calls and 4 website sales ($12,000) from Instagram and Facebook in December 2021, with
          $600 in ad spend.
        </p>
        <p className="studio__note">
          Worked backward from the sale: 4 sales at a 20% close rate need about 22 calls held; at 75% attendance, 30
          booked calls; at a 30% booking rate, about 100 qualified leads.
        </p>
      </Section>

      <Section label="Audience and offer" title="Who we spoke to and what we offered">
        <ul className="studio__pairs">
          <li>
            <strong>Audience.</strong> Owners and managers of small and mid-sized businesses in Costa Rica, 28 to 50,
            whose sales depend on WhatsApp or social media. Priority sectors: tourism and tours, restaurants, shops and
            own brands, professional services.
          </li>
          <li>
            <strong>Pain points.</strong> They lose clients after hours, answer bookings by hand, their website does
            not sell or they have none, and they do not know what a website costs or how long it takes.
          </li>
          <li>
            <strong>Offer.</strong> Websites that work for the business: online stores, bookings and online scheduling.
            The way in: a free 15-minute website review with GEXP. A visible price, from $3,000, to filter out the
            merely curious.
          </li>
          <li>
            <strong>Call to action.</strong> “Message me WEB.” One word, the same in every post, to measure which piece
            started each conversation.
          </li>
        </ul>
      </Section>

      <Section label="KPIs" title="How each objective was measured">
        <Table
          head={['Campaign objective', 'Main KPI', 'Where it is measured']}
          rows={[
            ['Visibility and reach', 'New users, search impressions', 'GA4, Search Console'],
            ['Interest and engagement', 'Engagement rate, average engagement time, pages per session', 'GA4'],
            ['Search traffic (SEO)', 'Clicks, CTR, average position', 'Search Console'],
            ['Conversion', 'Key events (forms, WhatsApp clicks, bookings), conversion rate', 'GA4'],
          ]}
        />
        <p className="studio__note">
          On social media, booked calls were the main KPI, followed through the funnel: reach, engagement,
          conversations, qualified leads, booked and held calls, sales and revenue, plus cost per conversation, cost per
          booked call and return on ad spend.
        </p>
      </Section>

      <Section label="Content strategy" title="Five pillars, each with a job in the funnel">
        <Table
          head={['Pillar', 'Share', 'What it shows', 'Job in the funnel']}
          numeric={[1]}
          rows={[
            ['Education', '30%', 'Common mistakes, what a website that sells needs', 'Reach and saves'],
            ['Authority', '25%', '600+ websites delivered, process, real timelines', 'Trust'],
            ['Before and after', '20%', 'Transformations of client websites', 'Desire and messages'],
            ['Direct offer', '15%', 'Packages, price from $3,000, free review', 'Conversion'],
            ['Social proof', '10%', 'Client results and comments', 'Answering doubts'],
          ]}
        />
        <p>
          A warm, close tone with real photos and on-trend styling. In one month: 20 feed posts (12 Reels and 8
          carousels), Stories every day (113 in total) and 4 ads. Designed in Canva; videos in motion graphics with no
          voice, only text, graphics and sound effects. Profile highlights were reorganized into Services, Prices,
          Projects and Booking.
        </p>
      </Section>

      <Section label="Ads and tracking" title="Where the $600 went">
        <Table
          head={['Campaign', 'Meta objective', 'Audience', 'Budget']}
          numeric={[3]}
          rows={[
            ['A. Prospecting', 'Messages to Instagram Direct', 'Costa Rica, 28 to 50, business owners, entrepreneurship interests', '$420'],
            ['B. Retargeting', 'Website traffic', 'People who engaged or watched half of a Reel in 30 days', '$180'],
          ]}
        />
        <Table
          head={['Creative tested in week 1', 'CTR', 'Cost per conversation', 'Decision']}
          numeric={[1, 2]}
          rows={[
            ['Before and after of a booking website', '3.1%', '$1.90', 'Winner, gets the budget'],
            ['Direct question: “Does your website bring you clients?”', '2.2%', '$2.70', 'Kept as second'],
            ['Client comment as text', '1.8%', '$3.20', 'Paused on day 8'],
            ['Packages and prices carousel', '1.4%', '$4.10', 'Turned off on day 6'],
          ]}
        />
        <ul className="studio__pairs">
          <li>
            <strong>Meta Business Suite.</strong> Instagram and Facebook linked, one inbox.
          </li>
          <li>
            <strong>Pixel and Conversions API.</strong> On gexpsoftware.com for retargeting and measurement.
          </li>
          <li>
            <strong>UTMs.</strong> In the bio link, every ad and every Story with a link.
          </li>
          <li>
            <strong>Google Analytics 4.</strong> Key events: WhatsApp click, form sent and confirmed booking.
          </li>
          <li>
            <strong>CRM in Excel.</strong> One row per conversation, from source and piece to call, proposal and sale,
            with a daily report.
          </li>
        </ul>
      </Section>

      <Section label="Sales process" title="From message to booked call">
        <ol className="studio__steps">
          <li>
            <strong>Reply in under 15 minutes.</strong> 8 a.m. to 8 p.m., a personal greeting, no generic auto-reply.
          </li>
          <li>
            <strong>Three-question diagnosis.</strong> What kind of business, whether they have a website today, what
            they want it to do.
          </li>
          <li>
            <strong>Qualification.</strong> Budget from $3,000, who decides and when they need it.
          </li>
          <li>
            <strong>Booking.</strong> Two specific times offered for the free 15-minute review.
          </li>
          <li>
            <strong>Confirmation and reminders.</strong> WhatsApp messages 24 hours and 1 hour before the call.
          </li>
          <li>
            <strong>CRM record.</strong> Everything logged the same day, with each lead’s status.
          </li>
        </ol>
      </Section>

      <div className="studio__model" role="note">
        <strong>Projected model.</strong> The execution and results below come from the campaign report’s model case: a
        projected scenario of the full plan, used as the reference targets for the month.
      </div>

      <Section label="Week by week" title="One review every Monday, one decision each week">
        <ol className="studio__weeks">
          <li>
            <span className="studio__when">Week 1</span>
            <p>
              Launch of 4 ads and the calendar: 38 conversations, 5 booked calls. The prices carousel was turned off and
              its budget moved to the before and after. Only 3 of 5 booked calls were held (60%).
            </p>
          </li>
          <li>
            <span className="studio__when">Week 2</span>
            <p>
              56 conversations, 9 bookings and the first sale (an online store). Added WhatsApp reminders and a Prices
              highlight with “from $3,000”, since many asked the price and did not qualify.
            </p>
          </li>
          <li>
            <span className="studio__when">Week 3</span>
            <p>
              The Reel “Your website loses clients while you sleep” reached 38,400 accounts. 68 conversations, 2 sales.
              Fixed blocks to answer DMs cut the average reply time from 2 hours to 11 minutes.
            </p>
          </li>
          <li>
            <span className="studio__when">Week 4</span>
            <p>
              70 conversations, 11 bookings and 2 more sales, with 82% attendance. Retargeting to people who watched
              half of a Reel and follow-up on 7 open proposals.
            </p>
          </li>
        </ol>
      </Section>

      <Section label="Results" title="The full funnel of the month">
        <ul className="studio__funnel" aria-label="Funnel results against targets">
          {FUNNEL.map(([name, value, target, note]) => (
            <li key={name}>
              <span className="studio__fname">{name}</span>
              <span className="studio__bar" aria-hidden="true">
                <i style={{ width: `${(value / 232) * 100}%` }} />
                <b style={{ left: `${(target / 232) * 100}%` }} />
              </span>
              <span className="studio__fval">
                {value}
                <span className="sr-only">, target {target}</span>
              </span>
              <span className="studio__fnote">{note}</span>
            </li>
          ))}
        </ul>
        <p className="studio__legend" aria-hidden="true">
          <i /> Result <b /> Target
        </p>
        <Table head={['KPI', 'Baseline', 'Target', 'Result', 'Against target']} numeric={[1, 2, 3, 4]} rows={KPIS} />
        <p className="studio__note">
          On the website (GA4): 1,480 sessions from Instagram and Facebook, a 61% engagement rate and 74 clicks to
          WhatsApp.
        </p>
      </Section>

      <Section label="Best pieces" title="The content that brought the messages">
        <Table
          head={['Piece', 'Format', 'Reach', 'Engagement', '“WEB” messages']}
          numeric={[2, 3, 4]}
          rows={[
            ['Your website loses clients while you sleep', 'Reel', '38,400', '3.9%', '61'],
            ['From WhatsApp bookings to online bookings', 'Before and after Reel', '24,100', '3.4%', '37'],
            ['5 mistakes that stop your website from selling', 'Carousel', '12,900', '2.8%', '22'],
          ]}
        />
        <ul className="studio__pairs">
          <li>
            <strong>Prices carousel as an ad.</strong> $4.10 per conversation. Prices work better in Story highlights
            than as an ad.
          </li>
          <li>
            <strong>“Meet the team” Reel.</strong> 2,100 accounts reached and no messages. Clients care about their
            result, not the team.
          </li>
        </ul>
      </Section>

      <Section label="Learnings" title="What the month taught">
        <ol className="studio__steps">
          <li>
            <strong>Transformation sells.</strong> The before and after beat every other format in reach, messages and
            sales.
          </li>
          <li>
            <strong>One keyword keeps everything in order.</strong> “WEB” showed which piece brought each conversation
            and each sale.
          </li>
          <li>
            <strong>Speed holds the funnel.</strong> Replying in minutes kept bookings near 30% while message volume
            almost doubled.
          </li>
          <li>
            <strong>Showing the price filters.</strong> “From $3,000” reduced curious messages without lowering booked
            calls.
          </li>
          <li>
            <strong>Reminders are worth money.</strong> Going from 60% to 77% attendance equals one more sale a month.
          </li>
        </ol>
        <p className="studio__note">
          Next month: raise ads to $900 with 70% on the winning creative, produce 4 new before and after Reels with
          December clients, publish 2 client case studies and start LinkedIn prospecting with the same qualification
          process.
        </p>
      </Section>
    </article>
  )
}
