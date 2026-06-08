// TODO: move services to portfolio.json
const services = [
  {
    number: '01',
    name: 'Machine Learning & AI',
    description: 'Building and deploying ML models including classification, NLP pipelines, and LLM integrations. From DistilBERT fine-tuning to XGBoost predictive systems.',
    tags: ['Python', 'scikit-learn', 'NLP', 'Hugging Face', 'XGBoost'],
  },
  {
    number: '02',
    name: 'Backend Development',
    description: 'Designing RESTful APIs and server-side systems with FastAPI, PHP, and Java. Database design and management with MySQL and SQL-based architectures.',
    tags: ['FastAPI', 'PHP', 'Java', 'MySQL', 'REST APIs'],
  },
  {
    number: '03',
    name: 'Full-Stack Web',
    description: 'End-to-end web applications from frontend UI to backend logic. Experience with HTML/CSS/JS, React, and multi-role system architectures.',
    tags: ['React', 'JavaScript', 'HTML/CSS', 'PHP', 'C#'],
  },
  {
    number: '04',
    name: 'Embedded & Robotics',
    description: 'Building autonomous hardware systems with Arduino and C++. Sensor integration, motor control, and real-time embedded logic for robotics applications.',
    tags: ['Arduino', 'C++', 'Embedded Systems', 'Sensors'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 px-6 border-t" style={{ borderColor: '#1a1a1a', background: '#0d0d0d' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <span className="section-number">06</span>
          <div className="h-px flex-1" style={{ background: '#1a1a1a' }} />
          <h2 className="text-xs tracking-[0.3em] uppercase" style={{ color: '#444' }}>
            What I Build
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {services.map((svc) => (
            <div
              key={svc.number}
              className="group p-6 rounded-sm border card-glow"
              style={{ background: '#111', borderColor: '#1e1e1e' }}
            >
              <div className="flex items-start gap-4 mb-4">
                <span
                  className="font-mono text-3xl font-black leading-none"
                  style={{ color: '#1e1e1e', transition: 'color 0.3s' }}
                >
                  {svc.number}
                </span>
                <h3 className="text-base font-semibold text-gray-300 leading-tight mt-1">
                  {svc.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: '#777' }}>
                {svc.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {svc.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
