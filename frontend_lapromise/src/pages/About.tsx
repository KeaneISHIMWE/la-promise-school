import React from 'react';
import { 
  AcademicCapIcon, 
  HeartIcon, 
  LightBulbIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const About: React.FC = () => {
  const values = [
    {
      icon: ShieldCheckIcon,
      title: 'Discipline',
      description: 'We instill self-discipline and respect for rules, creating an environment where learning thrives.'
    },
    {
      icon: AcademicCapIcon,
      title: 'Work',
      description: 'We believe in the value of hard work and dedication in achieving academic and personal excellence.'
    },
    {
      icon: StarIcon,
      title: 'Cleanliness',
      description: 'We maintain high standards of cleanliness in our environment, promoting health and well-being.'
    }
  ];

  const principles = [
    {
      icon: LightBulbIcon,
      title: 'Innovation',
      description: 'We embrace innovative teaching methods and modern educational technologies.'
    },
    {
      icon: HeartIcon,
      title: 'Care',
      description: 'We provide a nurturing environment where every student feels valued and supported.'
    },
    {
      icon: GlobeAltIcon,
      title: 'Global Citizenship',
      description: 'We prepare students to be responsible global citizens and future leaders.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              About La Promise School
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Excellence in education since our founding, serving the community of 
              Gisenyi, Rubavu with dedication and passion.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-900 mb-6">
              Our Story
            </h2>
          </div>
          
          <div className="prose prose-lg max-w-none text-secondary-700">
            <p className="text-lg leading-relaxed mb-6">
              La Promise School was founded with a vision to provide exceptional education 
              to the children of Gisenyi, Rubavu, and the surrounding communities in Rwanda. 
              Located in the beautiful Western Province, our school has been a beacon of 
              educational excellence, committed to nurturing young minds and shaping future leaders.
            </p>
            
            <p className="text-lg leading-relaxed mb-6">
              Our name "La Promise" reflects our commitment - a promise to every student, 
              every parent, and every community member that we will provide the highest 
              quality education possible. We believe that education is the key to unlocking 
              human potential and building a brighter future for Rwanda.
            </p>
            
            <p className="text-lg leading-relaxed">
              Since our establishment, we have grown from a small local school to a 
              recognized institution known for academic excellence, character development, 
              and community engagement. Our graduates have gone on to pursue higher 
              education and successful careers, contributing positively to their communities 
              and the nation.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              The three pillars that guide everything we do at La Promise School
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-secondary-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-secondary-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-primary-50 p-8 rounded-xl">
              <h3 className="text-2xl font-heading font-bold text-primary-800 mb-6">
                Our Mission
              </h3>
              <p className="text-secondary-700 leading-relaxed">
                At La Promise School, we are committed to shaping a brighter future for Rwanda 
                by providing high-quality, student-centered education. We nurture learners through 
                innovative teaching, modern resources, and a supportive environment that encourages 
                critical thinking, creativity, and character development. Our mission is to empower 
                every student to reach their full potential and become responsible citizens ready 
                to contribute to their communities and beyond.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-secondary-50 p-8 rounded-xl">
              <h3 className="text-2xl font-heading font-bold text-secondary-800 mb-6">
                Our Vision
              </h3>
              <p className="text-secondary-700 leading-relaxed">
                To be the leading educational institution in the Western Province of Rwanda, 
                recognized for academic excellence, character development, and community impact. 
                We envision a future where our graduates are confident, capable, and compassionate 
                leaders who contribute meaningfully to the development of Rwanda and the global community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Principles */}
      <section className="py-16 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-900 mb-4">
              Our Educational Principles
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              The fundamental beliefs that shape our approach to education
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <principle.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {principle.title}
                </h3>
                <p className="text-secondary-600">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Our Location
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Proudly serving the community of Gisenyi, Rubavu District, Western Province, Rwanda
          </p>
          <p className="text-lg text-primary-200 leading-relaxed">
            Located in the scenic town of Gisenyi on the shores of Lake Kivu, 
            La Promise School benefits from a beautiful and inspiring environment 
            that enhances the learning experience for our students.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
