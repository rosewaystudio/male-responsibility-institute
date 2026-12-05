import Image from "next/image";
import BookingForm from "@/components/BookingForm";
import PhotoCarousel from "@/components/PhotoCarousel";
import SignupForm from "@/components/SignupForm";
import SmartLink from "@/components/SmartLink";
import {
  book,
  book2,
  bookBundle,
  getStartedSteps,
  news,
  partners,
  program,
  site,
  testimonials,
  yearsOfService,
} from "@/lib/content";

const roman = ["i.", "ii.", "iii.", "iv.", "v.", "vi."];

export default function Home() {
  return (
    <>
      {/* ============ NAV ============ */}
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" aria-label={`${site.name}, back to top`}>
            <Image className="brand-logo" src="/images/mri-logo.png" alt={site.name} width={905} height={595} priority />
          </a>
          <nav className="nav-links" aria-label="Sections">
            <a href="#program">Program</a>
            <a href="#classroom">In Schools</a>
            <a href="#get-started">Get Started</a>
            <a href="#book">Books</a>
            <a href="#news">News</a>
          </nav>
          <div className="nav-ctas">
            <a className="btn btn-line" href="#book">Buy a Book</a>
            <a className="btn btn-gold" href="#inquire">
              <span>Get Started</span> <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ============ HERO ============ */}
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow">Positive Redirection Program</span>
              <h1>
                In-school support that helps students <em>get back on track.</em>
              </h1>
              <p className="lede">
                The Male Responsibility Institute brings the Positive Redirection Program into schools: quick one-on-one
                interventions, small-group sessions, and an incentive program for academic achievement. It&apos;s led by
                Odis Bellinger, MA, LLPC, who has worked with Detroit&apos;s young people for {yearsOfService} years.
              </p>
              <div className="btn-row">
                <a className="btn btn-gold" href="#inquire">
                  <span>Bring Odis to Your School</span>
                  <span className="arr" aria-hidden="true">→</span>
                </a>
                <a className="btn btn-line" href="#program">
                  <span>See the Program</span>
                  <span className="arr" aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <div className="hero-art">
              <Image
                className="hero-portrait"
                src="/images/odis-bellinger.png"
                alt="Odis Bellinger"
                width={1320}
                height={1621}
                sizes="(max-width: 980px) 480px, 45vw"
                priority
              />
              <p className="hero-caption">Odis Bellinger · MA, LLPC</p>
            </div>
          </div>
        </section>

        {/* ============ CURRENT PARTNERS ============ */}
        <section className="partners" aria-labelledby="partners-heading">
          <div className="wrap partners-inner">
            <h2 id="partners-heading" className="eyebrow">Current partners</h2>
            <ul className="partner-list">
              {partners.map((partner, i) => (
                <li key={i} className={`partner${partner.logo ? " has-logo" : ""}`}>
                  {partner.logo ? (
                    <Image src={partner.logo} alt={partner.name} width={240} height={96} />
                  ) : (
                    partner.name
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ PROGRAM ============ */}
        <section className="block dark" id="program">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">The Program</span>
              <h2>
                Positive Redirection, <em>in three parts.</em>
              </h2>
              <p className="lede">Schools can start with one part or bring in all three, depending on what their students need.</p>
            </div>
            <ol className="prog">
              {program.map((part, i) => (
                <li key={part.name}>
                  <span className="prog-k">Part {i + 1}</span>
                  <h3>{part.name}</h3>
                  <div className="chips">
                    {part.format.map((f) => (
                      <span key={f}>{f}</span>
                    ))}
                  </div>
                  <p>{part.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ IN THE CLASSROOM ============ */}
        <section className="block" id="classroom">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">In Schools</span>
              <h2>
                Odis and his team, <em>at work with students.</em>
              </h2>
            </div>
            <PhotoCarousel />
          </div>
        </section>

        {/* ============ TESTIMONIALS ============ */}
        <section className="block alt" aria-labelledby="testimonials-heading">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">In Their Words</span>
              <h2 id="testimonials-heading">
                What educators and <em>parents</em> say.
              </h2>
            </div>
            <div className="quotes">
              {testimonials.map((t) => (
                <figure className="qt" key={t.name}>
                  <blockquote>
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption>
                    <b>{t.name}</b>
                    <span>{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ============ HOW TO GET ODIS IN YOUR SCHOOL ============ */}
        <section className="block" id="get-started">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">Partner with MRI</span>
              <h2>
                How to get Odis <em>in your school.</em>
              </h2>
            </div>
            <ol className="steps">
              {getStartedSteps.map((step, i) => (
                <li key={step.title}>
                  <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="bundle-panel">
              <div className="bundle-visual">
                <Image src={book2.cover ?? book.cover} alt="" width={900} height={1254} />
                <Image src={book.cover} alt={book.title} width={900} height={1259} />
                <Image src={book2.cover ?? book.cover} alt="" width={900} height={1254} />
              </div>
              <div>
                <span className="eyebrow">Books included</span>
                <h3>
                  Books for your students, <em>built into the contract.</em>
                </h3>
                <ul>
                  {bookBundle.map((item, i) => (
                    <li key={item}>
                      <span>{roman[i]}</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a className="btn btn-gold" href="#inquire">
                  <span>Request a Proposal</span>
                  <span className="arr" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============ THE BOOK ============ */}
        <section className="block alt" id="book">
          <div className="wrap book-grid">
            <div>
              <Image
                className="book-cover"
                src={book.cover}
                alt={`${book.title}, by ${book.author}`}
                width={900}
                height={1259}
              />
              <p className="book-meta">By {book.author}</p>
            </div>
            <div>
              <span className="eyebrow">Books by Odis</span>
              <h2>
                {book.titleLead}
                <em>{book.titleEm}</em>
              </h2>
              <p className="book-sub">{book.subtitle}</p>
              <p className="lede">
                The message Odis has given in classrooms, gyms, and detention centers, in book form. Written for young
                men and for the parents, mentors, and educators working alongside them.
              </p>
              <div className="formats">
                <div className="fmt">
                  <span className="fmt-k">Paperback</span>
                  <span className="fmt-price">{book.paperback.price}</span>
                  <SmartLink className="btn btn-gold" href={book.paperback.orderDirectHref}>
                    <span>Order Direct</span>
                    <span className="arr" aria-hidden="true">→</span>
                  </SmartLink>
                  <SmartLink className="alt" href={book.paperback.amazonHref}>
                    or buy on Amazon
                  </SmartLink>
                </div>
                <div className="fmt">
                  <span className="fmt-k">Kindle</span>
                  <span className="fmt-price">
                    {book.kindle.price}
                    <small>on Amazon</small>
                  </span>
                  <SmartLink className="btn btn-line" href={book.kindle.href}>
                    <span>{book.kindle.price === "Free" ? "Download Free" : "Buy on Kindle"}</span>
                    <span className="arr" aria-hidden="true">→</span>
                  </SmartLink>
                </div>
              </div>
              <p className="bulk-note">
                Partner schools can have books built into their contract. <a href="#get-started">See how it works →</a>
              </p>
            </div>
          </div>

          <div className="wrap">
            <div className="book2">
              <div className={`book2-cover${book2.cover ? " has-cover" : ""}`}>
                {book2.cover ? (
                  <Image src={book2.cover} alt={`${book2.titleLead}${book2.titleEm} book cover`} fill sizes="160px" />
                ) : (
                  "Book 2 cover"
                )}
              </div>
              <div>
                <span className="eyebrow">Also by Odis</span>
                <h3>
                  {book2.titleLead}
                  <em>{book2.titleEm}</em>
                </h3>
                <p className="book2-sub">{book2.subtitle}</p>
                <p className="book2-desc">{book2.description}</p>
                <div className="book2-row">
                  <span className="fmt-price" style={{ fontSize: 32 }}>{book2.price}</span>
                  <SmartLink className="btn btn-line" href={book2.href}>
                    <span>Buy the Book</span>
                    <span className="arr" aria-hidden="true">→</span>
                  </SmartLink>
                  {book2.tag && <span className="ev-tag book2-tag">{book2.tag}</span>}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ ODIS IN THE NEWS ============ */}
        <section className="block dark" id="news">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">Odis in the News</span>
              <h2>
                Press and <em>features.</em>
              </h2>
            </div>
            <ul className="news">
              {news.map((item, i) => (
                <li key={i}>
                  <span className="news-outlet">{item.outlet}</span>
                  <h3>{item.headline}</h3>
                  <span className="news-date">{item.date}</span>
                  <SmartLink href={item.href}>
                    Read the story <span aria-hidden="true">→</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ ABOUT ODIS AND MRI ============ */}
        <section className="block mission" id="about">
          <div className="wrap mission-grid">
            <figure>
              <span className="qmark" aria-hidden="true">“</span>
              <blockquote>
                <p className="pull">
                  Early funeral processions and prisons are not for our Black males. College, trade schools, and
                  entrepreneurship are.
                </p>
              </blockquote>
              <figcaption className="attr">
                <b>Odis Bellinger</b>Founder · {site.name}
              </figcaption>
            </figure>
            <div className="mission-copy">
              <span className="eyebrow">About Odis and MRI</span>
              <p style={{ marginTop: 24 }}>
                <span className="mission-name">The Male Responsibility Institute</span> is an educational consulting
                company built on the work Odis began in Southeast Detroit in {site.founded}, when the city&apos;s
                institutions were doing little for its boys.
              </p>
              <p>
                It started as an after-school program at a single school. Today MRI works inside schools through the
                Positive Redirection Program, built on what Odis has said for more than three decades: every boy is
                someone&apos;s responsibility, and every boy grows up to carry responsibility of his own.
              </p>
            </div>
          </div>
        </section>

        {/* ============ INQUIRY ============ */}
        <section className="block booking" id="inquire">
          <div className="wrap form-shell">
            <div>
              <span className="eyebrow">Get Started</span>
              <h2>
                Bring the program to <em>your school.</em>
              </h2>
              <p className="lede" style={{ marginTop: 22 }}>
                Tell us about your school and the students you want to support. We&apos;ll reply within two business
                days to set up an intro call.
              </p>
              <div className="contact">
                <b>Direct</b>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                <br />
                {site.contact.phone}
                <br />
                {site.contact.location}
              </div>
            </div>
            <BookingForm />
          </div>
        </section>

        {/* ============ EMAIL SIGN-UP ============ */}
        <section className="dark signup" aria-labelledby="signup-heading">
          <div className="wrap signup-grid">
            <div>
              <h2 id="signup-heading">
                Stay in the <em>loop.</em>
              </h2>
              <p>Program news, new books, and occasional notes from Odis.</p>
            </div>
            <SignupForm />
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer>
        <div className="wrap foot">
          <div className="foot-name">
            {site.name}
            <span>Detroit · est. {site.founded}</span>
          </div>
          <span className="foot-copy">
            © {new Date().getFullYear()} {site.name} · Odis Bellinger, MA, LLPC
          </span>
          <nav className="foot-links" aria-label="Footer">
            <a href="#program">Program</a>
            <a href="#get-started">Get Started</a>
            <a href="#book">Books</a>
            <a href="#inquire">Contact</a>
          </nav>
        </div>
        <div className="wrap">
          <p className="foot-credit">
            Website powered by <SmartLink href={site.credit.href}>{site.credit.label}</SmartLink>
          </p>
        </div>
      </footer>
    </>
  );
}
