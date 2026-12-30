import { useEffect, useRef } from 'react';
import BrandIcon from './components/BrandIcon';
import Brief from './components/Brief';
import Detector from './components/Detector';
import RouteBoard from './components/RouteBoard';
import SystemMap from './components/SystemMap';
import ThemeToggle from './components/ThemeToggle';
import { certificates, education, fluno, method, otherWork, person, rounds, services } from './content';
import nmims from './nmims.webp';
import photo from './varun.webp';

const windingLine = 'M50 70 H290 A65 65 0 0 1 290 200 H110 A65 65 0 0 0 110 330 H350';
const windingStops = [0.03, 0.21, 0.4, 0.59, 0.78, 0.97];

function App() {
  const main = useRef<HTMLElement>(null);

  // The trunk line in the margin fills as the page is read.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = main.current;
      if (!node) return;
      const { top, height } = node.getBoundingClientRect();
      const read = (window.innerHeight * 0.55 - top) / height;
      node.style.setProperty('--read', String(Math.min(1, Math.max(0, read))));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <header className="top">
        <a className="top-name" href="#home">
          Varun Pendkar
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <ThemeToggle />
          <a className="top-cta" href="#contact">
            Start a project
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-text">
          <h1>
            <span>Hand me the job </span>
            <span>nobody should </span>
            <span>do by hand</span>
          </h1>
          <div className="hero-side">
            <p>
              I’m Sai Varun Pendkar, a freelance developer. I design, build and run automations end to end: the workflow, the
              back end, the front end, the servers and the apps.
            </p>
            <div className="hero-actions">
              <a className="button is-ink" href="#contact">
                Start a project
              </a>
              <a className="button is-line" href={person.linkedin} target="_blank" rel="noreferrer">
                <BrandIcon name="linkedin" />
                LinkedIn profile
              </a>
            </div>
          </div>
        </div>
        <RouteBoard />
      </section>

      <main ref={main}>
        <section className="work" id="work">
          <h2>Work</h2>

          <article className="project">
            <div className="project-head">
              <h3>Rounds</h3>
              <div>
                <p>
                  An app that brings doctors and hospitals together when a shift needs cover. I built it for iOS and
                  Android, along with the automations that keep it running.
                </p>
                <div className="project-links">
                  <a className="button is-ink" href="https://apps.apple.com/in/app/myrounds/id6814074161" target="_blank" rel="noreferrer">
                    App Store
                  </a>
                  <a className="button is-ink" href="https://play.google.com/store/apps/details?id=in.myrounds.app" target="_blank" rel="noreferrer">
                    Google Play
                  </a>
                  <a className="button is-line" href="https://myrounds.in" target="_blank" rel="noreferrer">
                    myrounds.in
                  </a>
                </div>
              </div>
            </div>
            <ol className="overview">
              {rounds.map((stage) => (
                <li key={stage}>{stage}</li>
              ))}
            </ol>
            <p className="overview-note">
              That is the view from the outside. How it works inside stays private, and I treat client projects the same way.
            </p>
          </article>

          <article className="project">
            <div className="project-head">
              <h3>Fluno</h3>
              <div>
                <p>
                  A personal care brand sold online. The automations cover both halves of the business: bringing customers in, and
                  getting orders paid, packed and delivered.
                </p>
                <div className="project-links">
                  <a className="button is-line" href="https://www.myfluno.com" target="_blank" rel="noreferrer">
                    myfluno.com
                  </a>
                </div>
              </div>
            </div>
            <SystemMap steps={fluno} path={windingLine} stops={windingStops} tone="red" />
          </article>

          <article className="project">
            <div className="project-head">
              <h3 className="is-long">X account check</h3>
              <div>
                <p>
                  AI that reads an account on X, formerly Twitter, and works out whether it is fake or run anonymously. It gives
                  its reasons, and it says when it is not sure. Change the signals to see how the answer moves.
                </p>
              </div>
            </div>
            <Detector />
          </article>

          <article className="project">
            <div className="project-head">
              <h3 className="is-long">Law At Ease</h3>
              <div>
                <p>
                  A legal services company where I worked across the business. I supported customers and the team, built front end
                  and back end features, set up automations, and helped with marketing and sales.
                </p>
                <div className="project-links">
                  <a className="button is-line" href="https://lawatease.com" target="_blank" rel="noreferrer">
                    lawatease.com
                  </a>
                </div>
              </div>
            </div>
            <ul className="handled">
              <li>Technical support</li>
              <li>Digital marketing</li>
              <li>Front end</li>
              <li>Back end</li>
              <li>Zoho automation</li>
              <li>Sales</li>
            </ul>
          </article>

          <h3 className="also">Also built</h3>
          <ul className="other">
            {otherWork.map((item) => (
              <li key={item.name}>
                <h4>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {item.name}
                    </a>
                  ) : (
                    item.name
                  )}
                </h4>
                <p>{item.text}</p>
                <span>{item.kind}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="services" id="services">
          <h2>What you can hand over</h2>
          <p className="services-note">
            Not sure what you need yet? <a href="#contact">Tell me what’s slowing you down</a> and we’ll work it out together.
          </p>
          <dl>
            {services.map((service) => (
              <div key={service.name}>
                <dt>{service.name}</dt>
                <dd>{service.text}</dd>
                <dd className="tools">{service.tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="method" id="method">
          <h2>How a project runs</h2>
          <ol>
            {method.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="about" id="about">
          <img className="portrait" src={photo} width={900} height={1096} loading="lazy" alt="Sai Varun Pendkar" />
          <div>
            <h2>About me</h2>
            <p className="about-lead">
              I take a job from the first conversation to the server it runs on. You deal with one person who understands the whole
              system, not a chain of handovers.
            </p>
            <h3>Education</h3>
            <ul className="plain">
              {education.map((item) => (
                <li key={item.place}>
                  {item.place === 'NMIMS' && <img className="school-logo" src={nmims} alt="" />}
                  <span>
                    <strong>{item.place}</strong>
                    {item.study}
                  </span>
                </li>
              ))}
            </ul>
            <h3>Certificates</h3>
            <ul className="certificates">
              {certificates.map((item) => (
                <li key={item.name}>
                  <BrandIcon name={item.icon} />
                  <span>
                    <strong>{item.name}</strong>
                    {item.issuer}
                  </span>
                </li>
              ))}
            </ul>
            <a className="button is-line" href={person.linkedin} target="_blank" rel="noreferrer">
              <BrandIcon name="linkedin" />
                LinkedIn profile
            </a>
          </div>
        </section>
      </main>

      <section className="contact" id="contact">
        <div>
          <h2>Tell me what you’re tired of doing</h2>
          <a className="contact-email" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <a className="contact-linkedin" href={person.linkedin} target="_blank" rel="noreferrer">
            <BrandIcon name="linkedin" />
                LinkedIn profile
          </a>
        </div>
        <Brief />
      </section>
    </>
  );
}

export default App;
