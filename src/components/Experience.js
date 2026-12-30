import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './../styles/Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Software Engineer Intern',
      company: 'Lenguas Club LLC',
      location: 'New York, USA',
      period: 'Sep 2025 – Dec 2026'
    },
    {
      title: 'Computer Programmer Intern',
      company: 'Global Health Impact',
      location: 'Binghamton, New York',
      period: 'Feb 2025 – Aug 2025'
    },
    {
      title: 'Senior Software Engineer',
      company: 'Oracle Financial Services Software',
      location: 'Mumbai, India',
      period: 'Oct 2022 – Aug 2024'
    },
    {
      title: 'Software Engineer',
      company: 'Oracle Financial Services Software',
      location: 'Mumbai, India',
      period: 'Aug 2019 – Sep 2022'
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.title}-${exp.period}`}
              className="experience-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 400, damping: 28 } }}
            >
              <div className="experience-header">
                <div className="experience-icon">
                  <FaBriefcase />
                </div>
                <div className="experience-title-section">
                  <h3 className="experience-title">{exp.title}</h3>
                  <h4 className="experience-company">{exp.company}</h4>
                  <div className="experience-meta">
                    <span className="experience-period">
                      <FaCalendarAlt /> {exp.period}
                    </span>
                    <span className="experience-location">
                      <FaMapMarkerAlt /> {exp.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
