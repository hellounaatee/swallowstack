import { motion } from 'framer-motion';
import { BookOpen, Code, Layers, Zap, CheckCircle } from 'lucide-react';

const courses = [
  {
    title: 'Java Full Stack Development',
    description: 'Master enterprise-grade application development with Java, Spring Boot, and modern frontend technologies.',
    icon: Code,
    features: ['Core & Advanced Java', 'Spring Boot & Microservices', 'Hibernate & JPA', 'React/Angular Integration', 'Database Design & SQL'],
    color: 'coral'
  },
  {
    title: 'MERN Stack Development',
    description: 'Become a full-stack JavaScript expert by building scalable applications with MongoDB, Express, React, and Node.js.',
    icon: Layers,
    features: ['MongoDB Database Modeling', 'Express.js Web Server', 'React Hooks & State Management', 'Node.js Backend Logic', 'RESTful API Development'],
    color: 'teal'
  }
];

const Learning = () => {
  return (
    <div className="pt-20">
      <section className="section bg-cream-50">
        <div className="container-custom text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-coral-50 text-coral-600 text-sm font-semibold border border-coral-100 mb-6 uppercase tracking-wider">
              SwallowStack Learning
            </span>
            <h1 className="heading-xl text-slate-900 mb-6">Empower Your Career with Expert-Led Courses</h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-12">
              Join our industry-aligned training programs designed to bridge the gap between academic learning and professional excellence.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`card hover-lift-glow border-t-4 ${course.color === 'coral' ? 'border-t-coral-500' : 'border-t-teal-500'}`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${course.color === 'coral' ? 'bg-coral-50 text-coral-500' : 'bg-teal-50 text-teal-500'}`}>
                    <course.icon size={26} />
                  </div>
                  <h2 className="heading-md text-slate-900">{course.title}</h2>
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {course.description}
                </p>
                <div className="space-y-3 mb-8">
                  {course.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle size={18} className={course.color === 'coral' ? 'text-coral-500' : 'text-teal-500'} />
                      <span className="text-sm font-medium text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <button className="btn-primary w-full">Enroll Now</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Learning;
