import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const CERTIFICATIONS = [
  {
    title: 'Introduction to Agent Skills',
    issuer: 'Anthropic',
    date: 'Mar 2026',
    description: 'Skills: Agentic AI Development.',
    credentialUrl: 'https://verify.skilljar.com/c/k7qruko8fxbb',
    image: '/images/portfolio_preview.png',
  },
  {
    title: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    date: 'Mar 2026',
    description: 'Credential ID: bmwprqf68txq. Skills: Model Context Protocol (MCP).',
    credentialUrl: 'https://verify.skilljar.com/c/bmwprqf68txq',
    image: '/images/portfolio_preview.png',
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    date: 'Mar 2026',
    description: 'Credential ID: e3dzt8aa25sn. Skills: Model Context Protocol (MCP).',
    credentialUrl: 'https://verify.skilljar.com/c/e3dzt8aa25sn',
    image: '/images/portfolio_preview.png',
  },
  {
    title: 'Generative AI',
    issuer: 'GeeksforGeeks',
    date: 'Nov 2025',
    description: 'Expires Dec 2025. Skills: Keras, TensorFlow, and related tools.',
    credentialUrl: 'https://media.geeksforgeeks.org/courses/certificates/bf24b22cedca24f901ab2a815a9df167.pdf',
    image: '/images/portfolio_preview.png',
  },
  {
    title: 'Python Full Course - Complete Beginner to Advanced',
    issuer: 'GeeksforGeeks',
    date: 'Jul 2025',
    description: 'Skills: Problem Solving, Python (Programming Language).',
    credentialUrl: 'https://media.geeksforgeeks.org/courses/certificates/f2ca5fd0decbbd8719bd13a707b77766.pdf',
    image: '/images/portfolio_preview.png',
  },
  {
    title: 'Full Stack Developer Bootcamp - Master Frontend to Backend',
    issuer: 'GeeksforGeeks',
    date: 'Jul 2025',
    description: 'Full-stack coverage from frontend to backend development.',
    credentialUrl: 'https://media.geeksforgeeks.org/courses/certificates/eec0977bb7de0003e3b758278e9ab56b.pdf',
    image: '/images/portfolio_preview.png',
  },
];

const isPdf = (url: string) => url.toLowerCase().endsWith('.pdf');

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-white mb-16 flex items-center gap-4 uppercase tracking-widest"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          <span className="w-2 md:w-3 h-10 md:h-12 bg-cyan-500 block rounded-r-lg" />
          CERTIFICATIONS
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden hover:-translate-y-1 transition-transform"
            >
              <div className="relative h-56 bg-slate-900/80 overflow-hidden">
                {isPdf(cert.credentialUrl) ? (
                  <object
                    data={cert.credentialUrl}
                    type="application/pdf"
                    className="w-full h-full"
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </object>
                ) : (
                  <iframe
                    src={cert.credentialUrl}
                    title={cert.title}
                    className="w-full h-full"
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold text-white">{cert.title}</h3>
                  <span
                    className="text-xs text-cyan-300 border border-cyan-400/30 px-2 py-1 rounded-full"
                    style={{ fontFamily: 'JetBrains Mono, monospace' }}
                  >
                    {cert.date}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-4">{cert.issuer}</p>
                <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                  {cert.description}
                </p>
                <a
                  href={cert.credentialUrl}
                  target={cert.credentialUrl.startsWith('http') ? '_blank' : undefined}
                  rel={cert.credentialUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white text-sm hover:bg-white/10 transition-colors"
                >
                  <ExternalLink size={16} />
                  View Credential
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
