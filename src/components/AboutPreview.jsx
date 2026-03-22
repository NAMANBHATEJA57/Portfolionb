import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const AboutPreview = () => {
  return (
    <section id="about" className="container" style={styles.section}>
      <div style={styles.layout}>
        <div style={styles.imageContainer}>
          <img src="https://placehold.co/400x400/EAEAEC/666666?text=Profile" alt="Naman" style={styles.image} />
        </div>
        <div style={styles.content}>
          <h2 style={styles.title}>Hi, I'm Naman.</h2>
          <p style={styles.text} className="text-muted">
            I'm a Product Designer combining strategic thinking with visual craft to solve complex problems and build systems that scale. I enjoy bridging the gap between user needs and business goals.
          </p>
          <a href="/about" style={styles.link} className="flex items-center gap-1 font-medium">
            Read full about <FiArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    paddingTop: '6rem',
    paddingBottom: '8rem',
  },
  layout: {
    display: 'flex',
    alignItems: 'center',
    gap: '4rem',
    flexWrap: 'wrap',
  },
  imageContainer: {
    flex: '0 0 240px',
    height: '240px',
    borderRadius: '50%',
    overflow: 'hidden',
    backgroundColor: 'var(--border-color)',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  content: {
    flex: 1,
    minWidth: '300px',
    maxWidth: '600px',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 600,
    marginBottom: '1rem',
    letterSpacing: '-0.02em',
  },
  text: {
    fontSize: '1.25rem',
    lineHeight: 1.6,
    marginBottom: '2rem',
  },
  link: {
    color: 'var(--text-main)',
    display: 'inline-flex',
    transition: 'opacity 0.2s',
  }
};

export default AboutPreview;
