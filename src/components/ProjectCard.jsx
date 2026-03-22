import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <article style={styles.card}>
      <div style={styles.imageContainer}>
        {/* Using a neutral placeholder since images are dynamic */}
        <img src={project.image || `https://placehold.co/800x600/EAEAEC/666666?text=${encodeURIComponent(project.title)}`} alt={project.title} style={styles.image} />
      </div>
      <div style={styles.content}>
        <h3 style={styles.title}>{project.title}</h3>
        <p style={styles.description} className="text-muted">{project.description}</p>
        {project.tags && (
          <div style={styles.tags} className="flex gap-1">
            {project.tags.map((tag, idx) => (
              <span key={idx} style={styles.tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const styles = {
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    textDecoration: 'none',
    color: 'inherit',
    groupHover: 'opacity-80'
  },
  imageContainer: {
    width: '100%',
    aspectRatio: '4/3',
    backgroundColor: 'var(--border-color)',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  title: {
    fontSize: '1.25rem',
    fontWeight: 600,
  },
  description: {
    fontSize: '1rem',
    lineHeight: 1.5,
  },
  tags: {
    marginTop: '0.5rem',
    flexWrap: 'wrap',
  },
  tag: {
    fontSize: '0.75rem',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    padding: '0.25rem 0.5rem',
    backgroundColor: 'var(--border-color)',
    borderRadius: '4px',
    color: 'var(--text-main)',
  }
};

export default ProjectCard;
