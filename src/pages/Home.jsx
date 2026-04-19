import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Cpu, Cloud, Shield, Zap, BookOpen } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const specializations = [
  { icon: Zap, text: 'Building high-performance applications' },
  { icon: Cpu, text: 'Integrating AI-driven intelligence' },
  { icon: Cloud, text: 'Delivering cloud-ready systems' },
  { icon: Shield, text: 'Ensuring security and scalability' },
];

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' },
  { value: '99%', label: 'Client Satisfaction' },
];

const carouselSlides = [
  {
    title: 'A new way to learn & get knowledge',
    text: 'SwallowStack is here for you with various courses & materials from skilled tutors all around the world',
    link: '/learning',
    cta: 'Join the Class',
    stats: [
      { value: '15,2K', label: 'Active students' },
      { value: '4,5K', label: 'Tutors' }
    ],
    images: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=600&auto=format&fit=crop', // Top Left
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&auto=format&fit=crop', // Bottom Left
      'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=600&auto=format&fit=crop'  // Right
    ]
  },
  {
    title: 'Master Enterprise Apps with Java Full Stack',
    text: 'Gain industrial-grade expertise in Java, Spring Boot, and Microservices. Become an enterprise-ready developer.',
    link: '/learning',
    cta: 'Join Java Course',
    stats: [
      { value: '10K+', label: 'Placed students' },
      { value: '250+', label: 'Hiring Partners' }
    ],
    images: [
      'https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg',
      'https://media.geeksforgeeks.org/wp-content/cdn-uploads/20230630120510/How-to-Start-Learning-Java.png',
      'https://cdni.iconscout.com/illustration/premium/thumb/college-student-boy-studying-on-laptop-with-e-books-illustration-svg-download-png-2261433.png?f=webp'
    ]
  },
  {
    title: 'Build Modern ProApps with MERN Stack',
    text: 'Master the power of JavaScript with MongoDB, Express, React, and Node.js. Build scalable web applications.',
    link: '/learning',
    cta: 'Start Learning',
    stats: [
      { value: '20K+', label: 'Community members' },
      { value: '500+', label: 'Live Projects' }
    ],
    images: [
      'https://media.istockphoto.com/id/1164538944/vector/woman-with-laptop-studying-or-working-concept-table-with-books-lamp-coffee-cup-vector.jpg?s=612x612&w=0&k=20&c=VhUj_AZoUnilUKdRessjsK6JQUjXCfum7RQyuzOr6_0=',
      'https://d1fn6xu754v319.cloudfront.net/MERN_Stack_9437df2ba9_62af1dd3fc.png',
      'https://www.infomazeelite.com/wp-content/uploads/2022/12/MERN-Stack-Development.png'
    ]
  }
];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* ─── Hero Carousel ─── */}
      <section className="relative pt-28 pb-16 bg-white overflow-hidden min-h-[90vh] flex items-center" id="hero">
        <div className="container-custom relative z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="max-w-xl mx-auto lg:mx-0 w-full relative z-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-6"
                >
                  <h1 className="text-5xl lg:text-[4rem] font-bold text-slate-900 leading-[1.1] tracking-tight">
                    {carouselSlides[activeSlide].title}
                  </h1>
                  
                  <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    {carouselSlides[activeSlide].text}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <Link to={carouselSlides[activeSlide].link}>
                      <button className="bg-coral-500 hover:bg-coral-600 text-white px-8 py-3.5 rounded-full font-semibold transition-colors duration-300 shadow-sm">
                        {carouselSlides[activeSlide].cta}
                      </button>
                    </Link>
                    <Link to="/about">
                      <button className="bg-white border-[1.5px] border-slate-300 text-slate-700 hover:border-slate-400 px-8 py-3.5 rounded-full font-semibold transition-all duration-300">
                        Learn more
                      </button>
                    </Link>
                  </div>

                  <div className="pt-10 flex items-center gap-8 md:gap-14">
                    <div className="flex flex-col">
                      <span className="text-3xl font-bold text-slate-900">{carouselSlides[activeSlide].stats[0].value}</span>
                      <span className="text-sm text-slate-500 font-medium whitespace-nowrap">{carouselSlides[activeSlide].stats[0].label}</span>
                    </div>
                    <div className="h-12 w-px bg-slate-300" />
                    <div className="flex flex-col">
                      <span className="text-3xl font-bold text-slate-900">{carouselSlides[activeSlide].stats[1].value}</span>
                      <span className="text-sm text-slate-500 font-medium whitespace-nowrap">{carouselSlides[activeSlide].stats[1].label}</span>
                    </div>
                    <div className="h-12 w-px bg-slate-300" />
                    <div className="flex flex-col items-center justify-center">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-900 mb-1">
                        <circle cx="8" cy="12" r="5" />
                        <circle cx="16" cy="12" r="5" />
                      </svg>
                      <span className="text-sm text-slate-500 font-medium">Resources</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="flex gap-2.5 mt-14">
                {carouselSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    className={`h-2.5 transition-all duration-500 rounded-full ${
                      activeSlide === i ? 'w-8 bg-coral-500' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Content - Image Collage */}
            <div className="relative w-full h-[500px] lg:h-[600px] hidden lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0"
                >
                  {/* Floating elements from design */}
                  {/* Decorative arrow circle */}
                  <div className="absolute top-[3%] left-[45%] w-16 h-16 rounded-full bg-teal-400 flex items-center justify-center z-30 shadow-sm border-[4px] border-white">
                    <ArrowRight size={26} className="text-white rotate-45" />
                  </div>
                  
                  {/* Top Left Image */}
                  <div className="absolute top-[1%] left-[-5%] w-[60%] h-[50%] rounded-[2rem] overflow-hidden shadow-sm z-10 bg-teal-50">
                    <img src={carouselSlides[activeSlide].images[0]} alt="Student" className="w-full h-full object-fit" />
                  </div>

                  {/* Decorative rings UI */}
                  <div className="absolute bottom-[40%] left-[38%] bg-coral-500 text-white rounded-full px-4 py-2.5 z-30 shadow-md border-[4px] border-white flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <circle cx="7" cy="12" r="4" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17" cy="12" r="4" />
                    </svg>
                  </div>

                  {/* Bottom Left Image */}
                  <div className="absolute bottom-[2%] left-[0%] w-[100%] h-[40%] rounded-[2rem] overflow-hidden shadow-sm z-20 bg-coral-50">
                     <img src={carouselSlides[activeSlide].images[1]} alt="Student" className="w-full h-full object-cover" />
                  </div>

                  {/* Right Image */}
                  <div className="absolute top-[-5%] right-[-5%] w-[48%] h-[60%] rounded-[2.5rem] overflow-hidden shadow-sm z-0 bg-teal-50">
                    <img src={carouselSlides[activeSlide].images[2]} alt="Student" className="w-full h-full object-cover" />
                  </div>

                  {/* Floating Decorative Elements */}
                  <div className="absolute top-[15%] right-[18%] w-4 h-4 rounded-full bg-coral-400" />
                  
                  <div className="absolute top-[48%] left-[-4%] text-teal-400">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"/>
                    </svg>
                  </div>
                  
                  <div className="absolute bottom-[20%] right-[12%] text-teal-400">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"/>
                    </svg>
                  </div>

                  <div className="absolute bottom-[10%] right-[22%] w-7 h-7 rounded-full bg-teal-400" />
                </motion.div>
              </AnimatePresence>
            </div>
            
          </div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="py-14 bg-white border-y border-slate-100" id="stats">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-display font-bold text-4xl text-coral-500 mb-1">{stat.value}</p>
                <p className="text-slate-500 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── What We Do ─── */}
      <section className="section bg-cream-50" id="what-we-do">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.p variants={fadeUp} className="text-coral-600 font-semibold text-sm uppercase tracking-wider mb-3">
                What We Do
              </motion.p>
              <motion.h2 variants={fadeUp} className="heading-lg text-slate-900 mb-5">
                In Today's Competitive Digital Landscape
              </motion.h2>
              <motion.p variants={fadeUp} className="text-slate-600 leading-relaxed mb-6">
                Businesses need more than software — they need smart, scalable, and secure solutions. SwallowStack
                empowers organizations with cutting-edge technology that automates processes, enhances
                decision-making, and accelerates growth.
              </motion.p>
              <motion.p variants={fadeUp} className="text-slate-600 leading-relaxed mb-8">
                Whether you are launching a new product or upgrading your enterprise platform, we walk with you at
                every step — from idea to implementation and beyond.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link to="/about" id="home-about-link">
                  <button className="btn-secondary gap-2 text-sm">
                    Learn More About Us <ArrowRight size={15} />
                  </button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {specializations.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={text}
                  variants={fadeUp}
                  className="card card-hover flex items-start gap-4 p-5"
                >
                  <div className="w-10 h-10 rounded-lg bg-coral-50 flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-coral-500" />
                  </div>
                  <p className="text-slate-700 text-sm font-medium leading-snug pt-1">{text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Insights & Excellence (Image Section) ─── */}
      <section className=" hidden section bg-white" id="gallery">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-coral-600 font-semibold text-sm uppercase tracking-wider mb-3"
            >
              Excellence in Action
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="heading-lg text-slate-900"
            >
              Driving Innovation Through <span className="text-teal-500">Intelligent Design</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden group h-80"
            >
              <img
                src="modern_tech_office_1776099464695.png"
                alt="Modern Tech Office"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-medium">State-of-the-Art Workspace</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative rounded-2xl overflow-hidden group h-80"
            >
              <img
                src="team_collaboration_1776099480769.png"
                alt="Team Collaboration"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-medium">Collaborative Problem Solving</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden group h-80"
            >
              <img
                src="software_development_code_1776099497085.png"
                alt="Software Development"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-medium">Precision Engineering</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Learning Preview ─── */}
      <section className="section bg-cream-50" id="learning-preview">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-teal-600 font-semibold text-sm uppercase tracking-wider mb-3">
                Learning & Development
              </p>
              <h2 className="heading-lg text-slate-900 mb-6">
                Upgrade Your Skills with <span className="text-coral-500">SwallowStack Learning</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                We believe in sharing knowledge and empowering the next generation of developers. Our expert-led
                courses in Java Full Stack and MERN Stack are designed to give you real-world technical expertise.
              </p>
              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center">
                    <CheckCircle size={14} className="text-teal-600" />
                  </div>
                  <span className="text-slate-700 font-medium">Java Full Stack Mastery</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-coral-100 flex items-center justify-center">
                    <CheckCircle size={14} className="text-coral-600" />
                  </div>
                  <span className="text-slate-700 font-medium">MERN Stack Expert Program</span>
                </div>
              </div>
              <Link to="/learning" id="home-learning-cta">
                <button className="btn-primary gap-2">
                  View Our Courses <ArrowRight size={16} />
                </button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-white rounded-2xl shadow-xl p-8 border border-slate-100 relative z-10">
                <div className="h-full border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-20 h-20 bg-coral-50 text-coral-500 rounded-full flex items-center justify-center mb-6">
                    <BookOpen size={40} />
                  </div>
                  <h3 className="heading-md text-slate-900 mb-4">Industrial Training</h3>
                  <p className="text-slate-500 text-sm">
                    Gain hands-on experience on live projects and industry-standard best practices.
                  </p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl -z-10 animate-blob" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-coral-500/10 rounded-full blur-3xl -z-10 animate-blob animation-delay-2000" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="py-20 bg-coral-500" id="cta-banner">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
              Ready to Build Something Great?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Have an idea, project, or business challenge? Let's talk. Our team is ready to help you transform
              ideas into intelligent digital products.
            </p>
            <Link to="/contact" id="home-bottom-cta">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-coral-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Contact Us Today <ArrowRight size={16} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
