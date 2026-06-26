import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Hammer, 
  Home, 
  Wrench, 
  Layers, 
  PaintBucket, 
  TreePine,
  Shield,
  Award,
  MessageCircle,
  CheckCircle
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';
import BeforeAfterCard from '@/components/BeforeAfterCard.jsx';
import TestimonialCard from '@/components/TestimonialCard.jsx';
import ContactForm from '@/components/ContactForm.jsx';
import ShoppingCart from '@/components/ShoppingCart.jsx';

const HomePage = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const services = [
    {
      icon: Hammer,
      title: 'Kitchen & Bathroom Remodeling',
      description: 'Transform your kitchen or bathroom into a modern, functional space that adds value to your home.',
      productId: 1,
    },
    {
      icon: Home,
      title: 'Home Additions & Extensions',
      description: 'Need more space? We design and build seamless additions that blend perfectly with your existing home.',
      productId: 2,
    },
    {
      icon: Wrench,
      title: 'Full Home Renovations',
      description: 'Complete home makeovers from concept to completion. We handle every detail of your renovation project.',
      productId: 3,
    },
    {
      icon: Layers,
      title: 'Roofing & Structural Work',
      description: 'Expert roofing installation and structural repairs to keep your home safe and weather-tight.',
      productId: 4,
    },
    {
      icon: PaintBucket,
      title: 'Flooring & Interior Finishing',
      description: 'Premium flooring installation and interior finishing touches that bring your vision to life.',
      productId: 5,
    },
    {
      icon: TreePine,
      title: 'Outdoor & Deck Construction',
      description: 'Expand your living space outdoors with custom decks, patios, and outdoor entertainment areas.',
      productId: 6,
    },
  ];

  const beforeAfterProjects = [
    {
      beforeImage: 'https://images.unsplash.com/photo-1578177154072-bbbd429d496f',
      afterImage: 'https://images.unsplash.com/photo-1617228069096-4638a7ffc906',
      location: 'West Lake Hills Kitchen',
    },
    {
      beforeImage: 'https://images.unsplash.com/photo-1662318685599-a33b7df38255',
      afterImage: 'https://images.unsplash.com/photo-1643949700446-7905f6e08b33',
      location: 'Downtown Austin Bathroom',
    },
    {
      beforeImage: 'https://images.unsplash.com/photo-1701862967669-7faf70f61493',
      afterImage: 'https://images.unsplash.com/photo-1497366412874-3415097a27e7',
      location: 'Cedar Park Home Addition',
    },
  ];

  const testimonials = [
    {
      quote: 'The team at SolidSpace turned our outdated kitchen into a stunning modern space. They were professional, on time, and stayed within budget. Highly recommend!',
      name: 'Marcus Chen',
      projectType: 'Kitchen Remodel',
    },
    {
      quote: 'We needed a home addition for our growing family. SolidSpace made the process smooth and stress-free. The quality of work exceeded our expectations.',
      name: 'Elena Rodriguez',
      projectType: 'Home Addition',
    },
    {
      quote: 'From start to finish, the bathroom renovation was handled with care and expertise. The attention to detail was impressive. Our bathroom looks amazing!',
      name: 'David Okonkwo',
      projectType: 'Bathroom Renovation',
    },
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: 'Licensed & Insured',
      description: 'Fully licensed, bonded, and insured for your peace of mind.',
    },
    {
      icon: Award,
      title: '15+ Years of Experience',
      description: 'Over a decade of delivering quality construction projects across Austin.',
    },
    {
      icon: MessageCircle,
      title: '500+ Happy Homeowners',
      description: 'Join hundreds of satisfied clients who trust us with their homes.',
    },
    {
      icon: CheckCircle,
      title: 'On-Time, On-Budget Guarantee',
      description: 'We commit to clear timelines and transparent pricing from day one.',
    },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>SolidSpace Constructions - Trusted Home Contractor in Austin, TX</title>
        <meta name="description" content="Professional home contractor serving Austin, TX. Specializing in kitchen remodels, bathroom renovations, home additions, and full home renovations. Licensed, insured, and trusted by 500+ homeowners." />
      </Helmet>

      <Header isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1694678924843-708990017372"
            alt="Modern luxury home exterior showcasing quality construction"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/70"></div>
        </div>

        <div className="relative z-10 container-custom px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
              We Build Spaces You're Proud to Call Home
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
              Trusted home contractor serving your area. Renovations, additions, and new builds — done right the first time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => scrollToSection('contact')}
                className="btn-gold text-lg px-8 py-6"
              >
                Get a Free Quote
              </Button>
              <Button
                onClick={() => scrollToSection('our-work')}
                className="btn-navy-outline bg-transparent text-white border-white hover:bg-white hover:text-navy text-lg px-8 py-6"
              >
                See Our Work
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">What We Do</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From small updates to complete transformations, we handle every aspect of your home improvement project.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                productId={service.productId}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="our-work" className="section-padding bg-warm-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Real Transformations, Real Results</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See the SolidSpace difference — from vision to finished project
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beforeAfterProjects.map((project, index) => (
              <BeforeAfterCard
                key={index}
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
                location={project.location}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="why-us" className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Why Choose SolidSpace</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're committed to quality, transparency, and your complete satisfaction
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-6"
              >
                <div className="bg-gold/10 p-4 rounded-xl flex-shrink-0">
                  <item.icon className="h-8 w-8 text-gold" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-navy mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-warm-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it — hear from homeowners we've helped
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                name={testimonial.name}
                projectType={testimonial.projectType}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-navy text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Home?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Get your free, no-obligation estimate today.
            </p>
            <Button
              onClick={() => scrollToSection('contact')}
              className="btn-gold text-lg px-10 py-6"
            >
              Request a Free Quote
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="section-padding bg-white">
        <div className="container-custom">
          <ContactForm />
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HomePage;