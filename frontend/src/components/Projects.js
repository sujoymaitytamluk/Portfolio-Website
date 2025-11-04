import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/projects')
      .then(res => setProjects(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>My Projects</h2>
      <div className="row">
        {projects.length === 0 && (
          <div className="col-12">
            <p className="text-muted">No projects found. Add some using the backend API (POST /api/projects).</p>
          </div>
        )}
        {projects.map((p) => (
          <div className="col-md-6" key={p._id}>
            <div className="card mb-3">
              <div className="row g-0">
                <div className="col-md-4">
                  <img src={p.image || 'https://via.placeholder.com/300x200'} className="img-fluid rounded-start" alt={p.title} />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">{p.title}</h5>
                    <p className="card-text">{p.description}</p>
                    <p>
                      <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                      {' | '}
                      <a href={p.demo} target="_blank" rel="noreferrer">Live Demo</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
