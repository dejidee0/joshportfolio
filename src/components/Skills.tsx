import React from 'react';
import { skills } from '../data/portfolio';

const Skills: React.FC = () => {
  const groupedSkills = {
    Advanced: skills.filter(skill => skill.level === 'Advanced'),
    Tools: skills.filter(skill => skill.level === 'Tools'),
    Frontend: skills.filter(skill => skill.level === 'Frontend')
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Advanced':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Tools':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'Frontend':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Technical Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Specialized in enterprise-grade .NET development, cloud-native architectures, 
            and modern DevOps practices that drive business success.
          </p>
        </div>

        <div className="space-y-12">
          {Object.entries(groupedSkills).map(([level, skillsList]) => (
            <div key={level} className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {level === 'Advanced' ? 'Core Backend Technologies' : 
                   level === 'Tools' ? 'Development Tools & DevOps' : 
                   'Frontend & Additional Skills'}
                </h3>
                <p className="text-gray-600">
                  {level === 'Advanced' ? 'Deep expertise in enterprise-grade backend development' :
                   level === 'Tools' ? 'Professional development workflow and automation' :
                   'Complementary frontend and modern web technologies'}
                </p>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {skillsList.map((skill, index) => (
                  <div
                    key={skill.name}
                    className={`group relative p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg ${getLevelColor(skill.level)}`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">{skill.icon}</div>
                      <div className="font-semibold text-sm mb-1">{skill.name}</div>
                      <div className="text-xs opacity-75">{skill.level}</div>
                    </div>
                    
                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-white bg-opacity-20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key Strengths */}
        <div className="mt-16 bg-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Technical Leadership & Architecture
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏗️</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Scalable Architecture</h4>
              <p className="text-gray-600 text-sm">
                Designing microservices and cloud-native solutions that scale with business growth
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Security First</h4>
              <p className="text-gray-600 text-sm">
                Implementing enterprise-grade security patterns and best practices
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Performance Optimization</h4>
              <p className="text-gray-600 text-sm">
                Optimizing applications for high throughput and low latency requirements
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;