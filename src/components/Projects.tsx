import React, { useState } from 'react';
import { ExternalLink, Github, ChevronRight, Award, Users, Clock } from 'lucide-react';
import { projects } from '../data/portfolio';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const handleProjectClick = (projectId: string) => {
    setSelectedProject(selectedProject === projectId ? null : projectId);
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Project Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Enterprise-grade applications built with cutting-edge technologies, 
            delivering measurable business impact and user value.
          </p>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="lg:grid lg:grid-cols-2 lg:gap-8">
                {/* Project Image */}
                <div className="relative overflow-hidden lg:h-full min-h-[300px]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-white/90 text-gray-900 text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-3 py-1 bg-white/90 text-gray-900 text-xs font-medium rounded-full">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 text-lg leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Key Achievements */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900 flex items-center">
                        <Award className="mr-2 text-yellow-500" size={18} />
                        Key Achievements
                      </h4>
                      <div className="grid sm:grid-cols-1 gap-2">
                        {project.achievements.map((achievement, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-600">
                            <ChevronRight className="text-green-500 mr-2 flex-shrink-0" size={16} />
                            {achievement}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4">
                      <button
                        onClick={() => handleProjectClick(project.id)}
                        className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
                      >
                        <span>{selectedProject === project.id ? 'Hide Details' : 'View Details'}</span>
                        <ChevronRight size={16} />
                      </button>
                      {project.liveUrl && (
                        <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200">
                          <ExternalLink size={16} />
                          <span>Live Demo</span>
                        </button>
                      )}
                      {project.githubUrl && (
                        <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200">
                          <Github size={16} />
                          <span>Source Code</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedProject === project.id && (
                <div className="border-t border-gray-100 bg-gray-50 p-8 lg:p-12">
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                        <Users className="mr-2 text-blue-500" size={18} />
                        My Contributions
                      </h4>
                      <ul className="space-y-2">
                        {project.contributions.map((contribution, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-600">
                            <ChevronRight className="text-blue-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                            {contribution}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                        <Clock className="mr-2 text-purple-500" size={18} />
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-600">
                            <ChevronRight className="text-purple-500 mr-2 mt-0.5 flex-shrink-0" size={14} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <p className="text-gray-600 leading-relaxed">
                      {project.longDescription}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 p-12 rounded-2xl text-white">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Build Your Next Enterprise Solution?
          </h3>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss how I can help your team deliver scalable, secure backend systems 
            that drive business growth and user satisfaction.
          </p>
          <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200">
            Start a Conversation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;