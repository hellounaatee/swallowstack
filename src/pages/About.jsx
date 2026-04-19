import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Heart } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const expertise = [
  'Artificial Intelligence & Machine Learning',
  'Enterprise Software Development',
  'Cloud & Microservices Architecture',
  'Full-Stack Web & Mobile Applications',
  'Digital Transformation Consulting',
];

const missionPoints = [
  'Intelligent systems',
  'Secure platforms',
  'Scalable architectures',
  'Reliable digital products',
];

const visionPoints = [
  'Artificial Intelligence',
  'Machine Learning',
  'Cloud Computing',
  'Emerging Technologies',
];

const About = () => {
  return (
    <div className="pt-20">
      {/* ─── Hero ─── */}
      <section className="section bg-cream-50" id="about-hero">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span
              variants={fadeUp}
              className="inline-block px-4 py-1.5 rounded-full bg-coral-50 text-coral-600 text-sm font-semibold border border-coral-100 mb-6"
            >
              About Us
            </motion.span>
            <motion.h1 variants={fadeUp} className="heading-xl text-slate-900 mb-6">
              Who We Are
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
              SwallowStack is a forward-thinking technology company dedicated to delivering intelligent, reliable,
              and future-ready software solutions. As a product-based and service-driven organization, we combine
              innovation, experience, and technical excellence to solve complex business challenges.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ─── Expertise ─── */}
      <section className="section bg-white" id="about-expertise">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.p variants={fadeUp} className="text-coral-600 font-semibold text-sm uppercase tracking-wider mb-3">
                Our Expertise
              </motion.p>
              <motion.h2 variants={fadeUp} className="heading-lg text-slate-900 mb-5">
                What We Specialize In
              </motion.h2>
              <motion.p variants={fadeUp} className="text-slate-500 leading-relaxed mb-8">
                We believe technology should simplify lives, not complicate them. That's why every solution we
                build is designed with usability, performance, and scalability at its core.
              </motion.p>
              <motion.ul variants={stagger} className="space-y-3">
                {expertise.map((item) => (
                  <motion.li key={item} variants={fadeUp} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-teal-500" />
                    </span>
                    <span className="text-slate-700">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900 rounded-2xl p-10 text-white"
            >
              <div className="flex items-center gap-3 mb-6">
                <Heart size={24} className="text-teal-400" />
                <h3 className="font-display font-semibold text-xl">Our Philosophy</h3>
              </div>
              <div className="space-y-5 text-slate-300 text-base leading-relaxed">
                <p>We treat every client as a long-term partner.</p>
                <p>We listen. We analyze. We innovate. We deliver.</p>
                <p className="text-white font-medium text-lg border-t border-slate-700 pt-5">
                  Our success lies in your success.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Mission & Vision ─── */}
      <section className="section bg-cream-50" id="about-mission-vision">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-coral-600 font-semibold text-sm uppercase tracking-wider mb-3">
              Our Direction
            </p>
            <h2 className="heading-lg text-slate-900">Mission & Vision</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="card border-t-4 border-t-coral-500"
              id="about-mission"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-lg bg-coral-50 flex items-center justify-center">
                  <Target size={22} className="text-coral-500" />
                </div>
                <div>
                  <p className="text-xs text-coral-500 font-semibold uppercase tracking-wider">Our Mission</p>
                  <h3 className="font-display font-bold text-xl text-slate-900">Driving Innovation Through Simplicity</h3>
                </div>
              </div>
              <p className="text-slate-600 mb-5 leading-relaxed">
                Our mission is to simplify complex real-world problems by building technology that improves
                efficiency, enhances productivity, and creates sustainable growth.
              </p>
              <ul className="space-y-2.5">
                {missionPoints.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-slate-700 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-coral-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="card border-t-4 border-t-teal-500"
              id="about-vision"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-lg bg-teal-50 flex items-center justify-center">
                  <Eye size={22} className="text-teal-600" />
                </div>
                <div>
                  <p className="text-xs text-teal-600 font-semibold uppercase tracking-wider">Our Vision</p>
                  <h3 className="font-display font-bold text-xl text-slate-900">Shaping the Future with Intelligent Technology</h3>
                </div>
              </div>
              <p className="text-slate-600 mb-5 leading-relaxed">
                Our vision is to become a global leader in intelligent automation and digital innovation — building
                world-class products and platforms powered by:
              </p>
              <ul className="space-y-2.5">
                {visionPoints.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-slate-700 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 bg-white border border-slate-200 rounded-2xl px-10 py-8 text-center"
          >
            <p className="text-slate-500 text-lg italic leading-relaxed max-w-3xl mx-auto">
              "Whether you're building from scratch or scaling intelligently, SwallowStack is your technology
              partner at every stage of growth."
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-16 bg-white border-t border-slate-100" id="about-cta">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="heading-md text-slate-900 mb-4">Ready to Work Together?</h2>
            <p className="text-slate-500 mb-8 max-w-lg mx-auto">
              Let's discuss how SwallowStack can help transform your business with intelligent digital solutions.
            </p>
            <Link to="/contact" id="about-cta-btn">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary gap-2"
              >
                Get in Touch <ArrowRight size={16} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
