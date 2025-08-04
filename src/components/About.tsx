import React from 'react';
import { CheckCircle, Globe, Users, Zap } from 'lucide-react';

const About: React.FC = () => {
  const valueStatements = [
    {
      icon: <Zap className="text-blue-600" size={24} />,
      title: "Driving backend excellence in high-growth SaaS and fintech",
      description: "Specialized in building scalable, secure systems that power business growth"
    },
    {
      icon: <CheckCircle className="text-green-600" size={24} />,
      title: "Trusted by teams for delivering mission-critical features on time",
      description: "Consistent track record of meeting deadlines without compromising quality"
    },
    {
      icon: <Globe className="text-purple-600" size={24} />,
      title: "Championing code quality, automation, and scalable infrastructure",
      description: "Advocate for best practices, CI/CD, and maintainable architecture"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                About Joshua
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                I'm a UK-based Backend Software Engineer with a passion for creating robust, scalable systems that drive business success. With over 5 years of experience in enterprise-grade .NET development, I specialize in building secure, high-performance applications for SaaS and fintech companies.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Recently relocated to the United Kingdom, I bring a fresh perspective combined with proven expertise in modern cloud-native architectures. I thrive in collaborative, cross-functional teams and have a track record of mentoring developers while delivering mission-critical features on tight deadlines.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">What I Bring to Your Team</h3>
              <div className="grid gap-4">
                {valueStatements.map((statement, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
                    <div className="flex-shrink-0 mt-1">
                      {statement.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{statement.title}</h4>
                      <p className="text-gray-600 text-sm">{statement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Eligibility */}
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <div className="flex items-center space-x-3 mb-3">
                <Globe className="text-blue-600" size={24} />
                <h3 className="text-lg font-semibold text-blue-900">UK Work Eligibility</h3>
              </div>
              <p className="text-blue-800">
                Fully eligible to work in the UK and EU. Available for hybrid, remote, or on-site roles. 
                Open to relocation within the UK for the right opportunity.
              </p>
            </div>
          </div>

          {/* Stats & Highlights */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-6">Professional Impact</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">Enterprise Applications Built</span>
                  <span className="text-2xl font-bold">15+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">Teams Collaborated With</span>
                  <span className="text-2xl font-bold">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">Code Reviews Completed</span>
                  <span className="text-2xl font-bold">500+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">Mentored Developers</span>
                  <span className="text-2xl font-bold">12</span>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Certifications</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Microsoft Azure Solutions Architect Expert</div>
                    <div className="text-sm text-gray-600">2022</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="text-green-600" size={20} />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Microsoft Certified: Azure Developer Associate</div>
                    <div className="text-sm text-gray-600">2021</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;