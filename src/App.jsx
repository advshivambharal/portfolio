import { useEffect, useMemo, useState } from 'react'

const education = [
  {
    degree: 'PhD in Law',
    institution: 'Faculty of Law, University of Delhi, New Delhi',
    status: 'Pursuing',
    detail: 'Year of Registration: 2025',
  },
  {
    degree: 'Master of Laws in Criminal Law',
    institution: 'Sardar Patel University of Police, Security and Criminal Justice, Jodhpur, Rajasthan',
    status: 'Completed',
    detail: 'Year of Completion: 2025 | Marks Obtained: 78.6%',
  },
  {
    degree: 'Master of Arts in Political Science',
    institution: 'Indira Gandhi National Open University, New Delhi',
    status: 'Completed',
    detail: 'Year of Completion: 2026 | Marks Obtained: 65.3%',
  },
  {
    degree: 'Bachelor of Laws',
    institution: 'Campus Law Centre, University of Delhi, New Delhi',
    status: 'Completed',
    detail: 'Year of Completion: 2022 | Marks Obtained: 58.13%',
  },
  {
    degree: 'Bachelor of Arts (Honours) in Political Science',
    institution: 'Kirori Mal College, University of Delhi, New Delhi',
    status: 'Completed',
    detail: 'Year of Completion: 2019 | Marks Obtained: 62.14%',
  },
  {
    degree: 'Senior Secondary School Examination (Class Twelfth)',
    institution: 'Rajkiya Pratibha Vikas Vidyalaya, Sector Ten, Dwarka, New Delhi',
    status: 'Completed',
    detail: 'Year of Completion: 2016 | Marks Obtained: 94.2%',
  },
  {
    degree: 'Secondary School Examination (Class Tenth)',
    institution: 'Rajkiya Pratibha Vikas Vidyalaya, Sector Ten, Dwarka, New Delhi',
    status: 'Completed',
    detail: 'Year of Completion: 2014 | Marks Obtained: 95%',
  },
]

const interests = [
  'Criminal Law and Criminal Justice Administration',
  'Constitutional Law and Constitutional Theory',
  'Law and Technology',
  'Artificial Intelligence and Fundamental Rights',
  'Cyber Law and Data Regulation',
  'Public Policy and Governance',
  'Comparative Constitutional and Regulatory Studies',
  'Human Rights and Social Justice',
]

const experience = [
  {
    role: 'Expert Speaker',
    org: 'Faculty of Law, Manipal University Jaipur',
    focus: 'Delivered a lecture on Police Administration and the Criminal Justice System',
    date: 'December 2025',
  },
  {
    role: 'Resource Person',
    org: 'State Council of Educational Research and Training, Delhi',
    focus: 'Lectures on Gender Sensitisation and Sustainable Development',
    date: 'July 2025',
  },
  {
    role: 'Leader of Tomorrow',
    org: '54th St. Gallen Symposium, Switzerland',
    focus: 'Selected among the top 100 globally',
    date: '3-9 May 2025',
  },
  {
    role: 'Police Trainer',
    org: 'Rajasthan Police Training Centre, Mandore, Jodhpur',
    focus: 'Training on new criminal laws and cyber laws',
    date: 'April-December 2024',
  },
  {
    role: 'Legal Intern',
    org: 'Serious Fraud Investigation Office, Government of India',
    focus: 'Corporate and financial fraud matters',
    date: 'September-November 2024',
  },
  {
    role: 'Legal Intern',
    org: 'A and S Legal Services, Karkardooma Courts, Delhi',
    focus: 'Litigation support and drafting',
    date: 'March-April 2022',
  },
  {
    role: 'Legal Intern',
    org: 'Office of Rohit Pandey and Associates, Supreme Court of India',
    focus: 'Constitutional and appellate litigation',
    date: 'February-April 2021',
  },
]

const publications = [
  {
    title: 'Harmonizing Rights: Community-Based Governance for Human-Wildlife Conflict in Assam',
    venue: 'International Journal of All Research Education and Scientific Methods',
    date: '22 September 2025',
    link: 'https://doi.org/10.56025/ijaresm.2025.1307251170',
  },
  {
    title: 'Gig Workers, Misclassification, and the Crisis of Rights: A Constitutional Piercing Approach',
    venue: 'International Journal of Creative Research Thoughts',
    date: '8 September 2025',
    link: 'https://doi.org/10.56975/ijcrt.v13i9.293492',
  },
  {
    title: 'Code, Constitution and Artificial Intelligence: Rethinking Fundamental Rights in the Algorithmic Era',
    venue: 'International Journal on Science and Technology',
    date: '5 September 2025',
    link: 'https://doi.org/10.71097/IJSAT.v16.i3.8087',
  },
  {
    title: 'Between Guardian and Arbiter: Seeking Equilibrium Between Activism and Restraint in Indian Jurisprudence',
    venue: 'International Journal for Multidisciplinary Research',
    date: '23 June 2025',
    link: 'https://doi.org/10.36948/ijfmr.2025.v07i03.49117',
  },
  {
    title: 'Digital Sovereignty in a Multipolar Age: Balancing Technology, Law and Autonomy in the Global South',
    venue: 'Essay selected at the 54th St. Gallen Symposium, Switzerland',
    date: '2025',
    link: 'https://symposium.org/community/young-community/54-sgs-lot/',
  },
  {
    title: "Artificial Intelligence Acts in Focus: Comparative Insights from the European Union and Canada for India's Policy Evolution",
    venue: 'Atlantis Press (part of Springer Nature)',
    date: '19 April 2025',
    link: 'https://doi.org/10.2991/978-94-6463-700-7_20',
  },
  {
    title: 'Conference Presentation: International Conference on Advancements in Computing Technologies and Artificial Intelligence (Computatia 2025)',
    venue: 'Vivekananda Global University, Jaipur',
    date: '2025',
    link: 'https://www.atlantis-press.com/proceedings/computatia-25',
  },
  {
    title: "Essay: Divining the Digital: Exploring the Indian Constitution's Embrace of Artificial Intelligence-Driven Rights in a New Age",
    venue: 'National University of Advanced Legal Studies, Kochi',
    date: '12 March 2025',
    link: null,
  },
  {
    title: "Essay: Originalism vs Living Constitutionalism: Judiciary's Power in the Post Maneka Gandhi Period",
    venue: 'Gujarat National Law University, Silvassa',
    date: '6 December 2024',
    link: null,
  },
]

const certifications = [
  'Certificate of Practice, Bar Council of India (2023)',
  'Qualified National Eligibility Test, eligible for Assistant Professor (December 2024)',
  'Leader of Tomorrow Certificate, St. Gallen Symposium, Switzerland (2025)',
  'Certificates of Appreciation, Rajasthan Police Training Centre, Jodhpur (2024)',
  'Certificate of Appreciation, State Council of Educational Research and Training, Delhi (July 2025)',
  'Letter of Appreciation, Manipal University Jaipur for lecture on Police Administration and the Criminal Justice System (December 2025)',
]

const knowledge = [
  'Criminal Law',
  'Constitutional Law',
  'Cyber Law and Data Regulation',
  'Alternative Dispute Resolution Mechanisms',
  'Laws Relating to Property',
  'Criminal Justice Administration',
  'Legal Research Methodology',
]

const professionalSkills = [
  'Legal Research and Academic Writing',
  'Litigation Support and Drafting',
  'Client Counselling and Legal Consultation',
  'Statutory Interpretation and Case Law Analysis',
  'Advocacy and Negotiation',
]

const technicalSkills = [
  'Use of Supreme Court Cases, All India Reporter, Manupatra, Westlaw, Lexis Nexis',
  'Research using JSTOR, Harvard Law Review, Cambridge University Press, Oxford University Press',
  'Operation of Court and Judicial Portals',
  'Microsoft Word, Microsoft PowerPoint, Microsoft Excel',
]

const navItems = [
  ['about', 'About'],
  ['education', 'Education'],
  ['interests', 'Research Areas'],
  ['experience', 'Experience'],
  ['publications', 'Publications'],
  ['honours', 'Honours'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

function Section({ id, title, subtitle, children, delay = 0 }) {
  return (
    <section
      id={id}
      className="reveal rounded-3xl border border-amber-100/70 bg-white/85 p-6 shadow-lg backdrop-blur-sm md:p-8"
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      <h2 className="font-serif text-2xl text-slate-900 md:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 text-sm tracking-wide text-slate-600">{subtitle}</p>}
      <div className="mt-5 space-y-4 text-slate-700">{children}</div>
    </section>
  )
}

function App() {
  const profileImageCandidates = useMemo(
    () => ['/profile.jpg', '/profile.JPG', '/profile.jpeg', '/profile.png', '/profile.webp'],
    [],
  )
  const [profileImageIndex, setProfileImageIndex] = useState(0)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-stone-50 text-slate-800">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(217,119,6,0.12),transparent_35%),radial-gradient(circle_at_85%_8%,rgba(14,116,144,0.16),transparent_35%),radial-gradient(circle_at_50%_90%,rgba(15,23,42,0.08),transparent_30%)]" />

      <header className="no-print fixed left-0 right-0 top-0 z-50 border-b border-stone-200/80 bg-stone-50/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-slate-900">Shivam Bharal</h1>
            <p className="text-sm text-slate-600">Advocate and Legal Researcher</p>
          </div>
          <nav className="flex flex-wrap gap-2 text-sm">
            {navItems.map(([href, label]) => (
              <a key={href} href={`#${href}`} className="rounded-full border border-stone-300 bg-white/70 px-3 py-1.5 transition hover:-translate-y-0.5 hover:border-amber-500 hover:text-amber-700">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl space-y-6 px-4 pb-8 pt-32 md:px-8 md:pb-10 md:pt-36">
        <div className="space-y-6">
          <section id="about" className="reveal rounded-3xl border border-slate-200 bg-white p-7 shadow-xl md:p-10" style={{ '--reveal-delay': '40ms' }}>
            <div className="grid items-start gap-8 md:grid-cols-[1.7fr_1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Academic Portfolio</p>
                <h2 className="mt-3 font-serif text-4xl leading-tight text-slate-900 md:text-5xl">Shivam Bharal</h2>
                <p className="mt-2 text-xl font-semibold tracking-wide text-slate-700 md:text-2xl">PhD Scholar in Law</p>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
                  Advocate and legal researcher specialising in criminal law, constitutional studies, and the interdisciplinary interface between law, technology, and public policy.
                </p>
                <div className="mt-6 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
                  <p className="rounded-xl bg-stone-100 px-4 py-3"><span className="font-semibold">Institutional Affiliation:</span> Faculty of Law, University of Delhi</p>
                  <p className="rounded-xl bg-stone-100 px-4 py-3"><span className="font-semibold">Location:</span> New Delhi, India</p>
                </div>
              </div>
              <div className="mx-auto w-full max-w-[14rem] md:ml-auto md:mr-0 md:max-w-[16rem]">
                <img
                  src={profileImageCandidates[profileImageIndex]}
                  alt="Portrait of Shivam Bharal"
                  className="block h-72 w-full rounded-2xl border border-stone-200 object-cover object-top shadow-md md:h-80"
                  onError={() => {
                    setProfileImageIndex((current) =>
                      current < profileImageCandidates.length - 1 ? current + 1 : current,
                    )
                  }}
                />
              </div>
            </div>
          </section>

          <Section id="education" title="Educational Qualifications" delay={80}>
            <div className="grid gap-4">
              {education.map((item) => (
                <article key={item.degree} className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md">
                  <h3 className="font-semibold text-slate-900">{item.degree}</h3>
                  <p className="mt-1 text-sm text-slate-700">{item.institution}</p>
                  <p className="mt-2 text-sm"><span className="font-medium">Status:</span> {item.status}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="interests" title="Research Interests and Areas of Specialisation" subtitle="Interdisciplinary Orientation" delay={120}>
            <div className="grid gap-3 sm:grid-cols-2">
              {interests.map((item) => (
                <p key={item} className="rounded-xl border border-cyan-100 bg-cyan-50/60 px-4 py-3 text-sm">
                  {item}
                </p>
              ))}
            </div>
          </Section>

          <Section id="experience" title="Professional Experience and Teaching Engagements" subtitle="Chronological Order" delay={160}>
            <div className="relative space-y-4 before:absolute before:bottom-0 before:left-3 before:top-0 before:w-px before:bg-slate-200">
              {experience.map((item) => (
                <article key={`${item.role}-${item.date}`} className="relative rounded-2xl border border-slate-200 bg-white p-4 pl-8">
                  <span className="absolute left-[11px] top-6 h-2.5 w-2.5 rounded-full bg-amber-600" />
                  <h3 className="font-semibold text-slate-900">{item.role}</h3>
                  <p className="text-sm text-slate-700">{item.org}</p>
                  <p className="mt-2 text-sm text-slate-600">{item.focus}</p>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wide text-cyan-800">{item.date}</p>
                </article>
              ))}
            </div>
          </Section>

          <Section id="publications" title="Publications, Conferences, and Research Output" subtitle="Chronological Order" delay={200}>
            <div className="grid gap-4">
              {publications.map((item) => (
                <article key={`${item.title}-${item.date}`} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-700">{item.venue}</p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-slate-500">{item.date}</p>
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-medium text-cyan-700 underline decoration-cyan-500/40 underline-offset-4 transition hover:text-cyan-900">
                      {item.link}
                    </a>
                  )}
                </article>
              ))}
            </div>
          </Section>

          <Section id="honours" title="Certifications, Honours, and Academic Training" delay={240}>
            <ul className="grid gap-3 md:grid-cols-2">
              {certifications.map((item) => (
                <li key={item} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">{item}</li>
              ))}
            </ul>
          </Section>

          <Section id="skills" title="Professional Skills and Areas of Knowledge" delay={280}>
            <div className="grid gap-5 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="font-semibold text-slate-900">Areas of Knowledge</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {knowledge.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="font-semibold text-slate-900">Professional Skills</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {professionalSkills.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-4">
                <h3 className="font-semibold text-slate-900">Technical and Research Skills</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {technicalSkills.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </Section>

          <Section id="contact" title="Contact Information and Professional Profiles" delay={320}>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-sm"><span className="font-semibold">Email Address:</span> advshivambharal@gmail.com</p>
                <p className="mt-2 text-sm"><span className="font-semibold">Contact Numbers:</span> +91 9555728992; +91 7011995831</p>
                <p className="mt-2 text-sm"><span className="font-semibold">Location:</span> New Delhi, India</p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-4">
                <a className="block text-sm text-cyan-700 underline decoration-cyan-400/50 underline-offset-4" target="_blank" rel="noreferrer" href="https://advshivambharal.github.io">Academic Website</a>
                <a className="mt-2 block text-sm text-cyan-700 underline decoration-cyan-400/50 underline-offset-4" target="_blank" rel="noreferrer" href="https://scholar.google.com/citations?hl=en&user=ZMFdyfQAAAAJ">Google Scholar</a>
                <a className="mt-2 block text-sm text-cyan-700 underline decoration-cyan-400/50 underline-offset-4" target="_blank" rel="noreferrer" href="https://orcid.org/0009-0007-6672-1299"><span className="font-semibold">ORCID Identifier:</span> 0009-0007-6672-1299</a>
                <a className="mt-2 block text-sm text-cyan-700 underline decoration-cyan-400/50 underline-offset-4" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/advshivambharal">LinkedIn</a>
              </article>
            </div>
          </Section>
        </div>

      </main>
    </div>
  )
}

export default App
