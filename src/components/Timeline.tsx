import React from 'react';
import { Calendar, MapPin, Award, Briefcase, GraduationCap, Plane } from 'lucide-react';
import { timeline } from '../data/portfolio';

const Timeline: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="text-blue-600" size={24} />;
      case 'work':
        return <Briefcase className="text-green-600" size={24} />;
      case 'certification':
        return <Award className="text-yellow-600" size={24} />;
      case 'relocation':
        return <Plane className="text-purple-600" size={24} />;
      default:
        return <Calendar className="text-gray-600" size={24} />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'education':
        return 'bg-blue-50 border-blue-200';
      case 'work':
        return 'bg-green-50 border-green-200';
      case 'certification':
        return 'bg-yellow-50 border-yellow-200';
      case 'relocation':
        return 'bg-purple-50 border-purple-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <section id="timeline" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Career Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From academic excellence to enterprise-grade software engineering, 
            culminating in a strategic move to the UK tech ecosystem.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                  <div className="w-16 h-16 bg-white rounded-full border-4 border-blue-600 flex items-center justify-center shadow-lg">
                    {getIcon(item.type)}
                  </div>
                </div>

                {/* Content Card */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className={`bg-white p-6 rounded-xl shadow-lg border-2 hover:shadow-xl transition-all duration-300 ${getTypeColor(item.type)}`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold text-blue-600">
                        {item.year}
                      </span>
                      <div className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-gray-700 capitalize">
                        {item.type}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    
                    {item.company && (
                      <div className="flex items-center text-blue-600 font-medium mb-3">
                        <MapPin size={16} className="mr-1" />
                        {item.company}
                      </div>
                    )}
                    
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Status */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-2xl text-white text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
              <MapPin className="text-white" size={24} />
            </div>
            <h3 className="text-2xl font-bold">Currently in the United Kingdom</h3>
          </div>
          <p className="text-xl opacity-90 mb-6">
            Actively seeking backend engineering opportunities with innovative UK/EU teams
          </p>
          <div className="flex items-center justify-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span>Available for immediate start</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
              <span>Open to hybrid/remote roles</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              <span>UK/EU work authorized</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;