import { assetPath } from "./paths";
import {
  ArrowUpRight,
  ArrowDown,
  MapPin,
  Download,
  BrainCircuit,
  Workflow,
  ChartSpline,
  ScanEye,
  Database,
  Blocks,
} from "lucide-react";
import Image from "next/image";
import {
  projects,
  expertise,
  email,
  education as ed,
  skills,
  confirmed,
} from "./data";
import { ContactForm, Preview, Reveal } from "./ui";
import Sphere from "./sphere";
function Social() {
  return (
    <div className="social flex gap-6">
      <a href="https://github.com/muhammedmunavvir22">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.91.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.6 10.6 0 0 1 5.52 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.15-5.01 5.43.4.34.75 1.01.75 2.04v2.97c0 .29.2.64.76.53A11 11 0 0 0 12 1" />
        </svg>
        GitHub
      </a>
      <a href="https://linkedin.com/in/muhammed-munavvir-c">
        <b>in</b>LinkedIn
      </a>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <section id="home">
        <div className="hero">
          <Sphere />
          <Reveal>
            <div className="intro">
              <i />
              Hello, I’m Muhammed Munavvir C.
            </div>
            <h1>
              Engineering
              <br />
              Intelligence<span>.</span>
              <br />
              Building the Future<span>.</span>
            </h1>
            <div className="role">
              AI Engineer <em /> Agentic AI <em /> Machine Learning
            </div>
            <p>
              I explore artificial intelligence, machine learning and
              intelligent automation to build practical solutions for real-world
              challenges.
            </p>
            <div className="actions flex gap-3">
              <a className="btn dark" href="#work">
                Explore My Work <ArrowUpRight />
              </a>
              <a
                className="btn"
                href={assetPath("/resume.pdf")}
                download="Muhammed-Munavvir-C.pdf"
              >
                Download Resume <Download />
              </a>
            </div>
          </Reveal>
        </div>
        <div className="rail">
          <Social />
          <a href="#about" className="scroll">
            <ArrowDown /> Scroll down
          </a>
          <div>
            <MapPin />
            Based in Kerala, India
          </div>
        </div>
      </section>
      <section id="about" className="pair">
        <Image
          className="rounded-xl"
          width={530}
          height={530}
          src={assetPath("/portrait.jpeg")}
          alt="Muhammed Munavvir C"
        />
        <Reveal>
          <small>About Me</small>
          <h2>Turning intelligence into impact.</h2>
          <p>
            I’m Muhammed Munavvir C, with an academic background in Artificial
            Intelligence and Data Science and a strong interest in AI
            engineering, machine learning, autonomous agents and intelligent
            automation.
          </p>
          <p>
            I enjoy exploring emerging technologies and developing practical
            solutions that combine data, software and artificial intelligence.
          </p>
        </Reveal>
      </section>
      <section id="work">
        <Reveal>
          <h2>Selected Works.</h2>
          <p>
            Two machine learning projects exploring price forecasting and ride
            cancellation prediction.
          </p>
        </Reveal>
        <div className="projects">
          {projects.map((p, i) => (
            <a key={p.slug} href={assetPath(`/work/${p.slug}/`)}>
              <Preview src={p.image} title={p.title} />
              <small>Project 0{i + 1} / Concept mockup</small>
              <h3>{p.title}</h3>
              <p>{p.summary ?? p.overview}</p>
              <p className="categories">{p.tags}</p>
              <strong>
                View Project <ArrowUpRight />
              </strong>
            </a>
          ))}
        </div>
      </section>
      <section id="expertise">
        <Reveal>
          <h2>Areas of Expertise.</h2>
        </Reveal>
        {expertise.map(([name, description], i) => {
          const Icon = [
            BrainCircuit,
            Workflow,
            ChartSpline,
            ScanEye,
            Database,
            Blocks,
          ][i];
          return (
            <div className="row" key={name}>
              <small>Project 0{i + 1}</small>
              <h3>{name}</h3>
              <p>{description}</p>
              <Icon size={42} strokeWidth={1} />
            </div>
          );
        })}
      </section>
      {!!confirmed.length && (
        <section>
          <h2>Technical Stack.</h2>
          {Object.entries(skills).map(([name, list]) => {
            const items = list.filter(([n]) => confirmed.includes(n));
            return items.length ? (
              <div key={name}>
                <h3>{name}</h3>
                <div className="flex flex-wrap gap-6 my-6">
                  {items.map(([n, id]) => (
                    <div key={n}>
                      <img
                        className="grayscale hover:grayscale-0 mb-2"
                        width="30"
                        alt=""
                        src={"https://cdn.simpleicons.org/" + id}
                      />
                      {n}
                    </div>
                  ))}
                </div>
              </div>
            ) : null;
          })}
        </section>
      )}
      <section className="pair">
        <h2>Academic Background.</h2>
        <div>
          <h3>B.Tech — Artificial Intelligence and Data Science</h3>
          {[ed.college, ed.university, ed.period, ed.coursework].map(
            (v) => v && <p key={v}>{v}</p>,
          )}
          {!!ed.certifications.length && (
            <p>Certifications · {ed.certifications.join(", ")}</p>
          )}
        </div>
      </section>
      <section id="contact" className="pair">
        <div>
          <h2>Let’s build something intelligent.</h2>
          <p>
            Interested in AI, innovative technology or meaningful
            collaborations? I’d love to connect.
          </p>
          <address className="my-8 not-italic leading-8">
            Muhammed Munavvir C · Kerala, India
            <br />
            <a href={"mailto:" + email}>{email}</a>
            <br />
            <a href="tel:+918089172437">+91 8089172437</a>
          </address>
          <Social />
        </div>
        <ContactForm />
      </section>
    </>
  );
}
