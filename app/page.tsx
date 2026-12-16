import Nav from "../components/Nav";

const domains = ["Fintech", "Edtech", "Cybersecurity", "Enterprise SaaS"];

const skills = [
  ["Frontend", ["React", "TypeScript"]],
  ["Backend", [".NET", "C#"]],
  ["Cloud", ["AWS", "Azure"]],
] as const;

const projects = [
  {
    name: "Sample LOS",
    description:
      "A loan origination system demo with a Kanban-style loan pipeline (Application through Funded), loan detail pages, new-application entry and resettable sample data. All people and loans are fictional.",
    href: "https://sample-los-app.vercel.app/",
  },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero wrap">
          <img src="/profile.webp" alt="Portrait of Steve Yoo" width={240} height={240} />
          <div>
            <p className="eyebrow">Entrepreneur &amp; Engineer</p>
            <h1>Senior full-stack software engineer</h1>
            <p>13+ years building software with React, TypeScript, .NET and C#. Based in the Chicago area.</p>
            <a className="button" href="#contact">Get in touch</a>
          </div>
        </section>

        <section id="about" className="wrap">
          <h2>My journey</h2>
          <p>
            I started in business operations after undergrad. Then, with no programming experience,
            I created a software application that automated a weekly operations report. This
            automated report saved 2 days of work for an analyst. It was at that moment I realized I
            could have a career in software development.
          </p>
        </section>

        <section id="experience" className="wrap">
          <h2>Experience</h2>
          <p>Industries I have built software in:</p>
          <ul className="grid">
            {domains.map((name) => (
              <li className="card" key={name}>
                <h3>{name}</h3>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="wrap">
          <h2>Portfolio projects</h2>
          <ul className="grid">
            {projects.map((project) => (
              <li className="card" key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  View live demo<span className="visually-hidden"> of {project.name} (opens in a new tab)</span> →
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="wrap">
          <h2>Skills</h2>
          <ul className="grid">
            {skills.map(([group, items]) => (
              <li className="card" key={group}>
                <h3>{group}</h3>
                <p>{items.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="wrap">
          <h2>Contact</h2>
          <p>See my code and reach me through GitHub.</p>
          <a className="button" href="https://github.com/tuuk79">github.com/tuuk79</a>
        </section>
      </main>
      <footer className="wrap">© Steve Yoo</footer>
    </>
  );
}
