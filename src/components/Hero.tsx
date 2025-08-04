import React from 'react';
import { Download, Linkedin, Mail, MapPin, Clock, Phone } from 'lucide-react';
import profilePic from '../images/josh.jpg';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-blue-600 font-medium">
                <MapPin size={16} />
                <span>Based in the United Kingdom</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Backend Software Engineer
               
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Building Secure, Scalable Systems with .NET & Azure
              </p>
              <p className="text-lg text-gray-500 leading-relaxed">
                Empowering businesses through robust backend engineering, modern DevOps, and seamless cloud integration.
              </p>
            </div>

            {/* Status Indicators */}
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 text-green-700 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Available for immediate start</span>
              </div>
              <div className="flex items-center space-x-2 px-3 py-2 bg-blue-50 text-blue-700 rounded-full">
                <Clock size={14} />
                <span>UK timezone (GMT/BST)</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/Joshua O. Ashaire Backend Developer Resume.pdf"
                download
                className="flex items-center justify-center space-x-2 px-8 py-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Download size={20} />
                <span>Download CV</span>
              </a>
              <a
                href="https://www.linkedin.com/in/joshua-ashaire-ba6a4b152"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 px-8 py-4 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transform hover:scale-105 transition-all duration-200"
              >
                <Linkedin size={20} />
                <span>Connect on LinkedIn</span>
              </a>
              <a
                href="mailto:ashairejoshua@gmail.com"
                className="flex items-center justify-center space-x-2 px-8 py-4 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transform hover:scale-105 transition-all duration-200"
              >
                <Mail size={20} />
                <span>Email Me</span>
              </a>
              <a
                href="tel:+447498263548"
                className="flex items-center justify-center space-x-2 px-8 py-4 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-200"
              >
                <Phone size={20} />
                <span>Call Me</span>
              </a>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">5+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">20+</div>
                <div className="text-sm text-gray-600">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">100%</div>
                <div className="text-sm text-gray-600">Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Professional Photo */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl transform rotate-3"></div>
              <div className="relative bg-white p-2 rounded-2xl shadow-xl">
                <img
                  src={profilePic}
                  alt="Joshua Ashaire - Backend Software Engineer"
                  className="w-full h-[500px] object-cover rounded-xl"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-2 text-sm font-medium text-gray-900">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Ready to work</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
