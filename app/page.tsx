"use client"

import React , { useState, useEffect } from 'react';
import { ChevronRight, Code, Users, Trophy, Star, ArrowRight, CheckCircle, MessageCircle, Calendar, TrendingUp } from 'lucide-react';
import HomeHeader from './components/homeHeader';
import { wordpressApiCall } from './lib/wordpress';
import InfoBox from './components/infoBox';


type Hero = {
  devs_helped: number;
  hero_title: string;
  hero_content: string;
  hero_left_button_text: string;
  hero_right_button_text: string;
}

type Features = {
  features_title: string;
  features_content: string;
}
export default function DevMentorDaveHomepage() {
  // const [pageTitle, setPageTitle] = useState('');
  // const [pageContent, setPageContent] = useState('');
  const [hero, setHero] = useState<Hero>({ devs_helped: 0, hero_title: '', hero_content: '', hero_left_button_text: '', hero_right_button_text: '' });
  const [features, setFeatures] = useState<Features>({ features_title: '', features_content: '' });
  
  useEffect(() => {
      wordpressApiCall('wp/v2/pages?slug=home-page').then((data) => {
        console.log(data[0].acf);
        // setPageTitle(data[0].title.rendered);
        // setPageContent(data[0].content.rendered);
        setHero(data[0].acf);
        setFeatures(data[0].acf);
        // wordpressApiCall('wp/v2/media/' + data[0].acf.image_1).then((image) => {
        //   setImage1(image.source_url);
        // });
      });
    }, []);

  const [infoBoxes, setInfoBoxes] = useState<any>(null);
  
  useEffect(() => {
      wordpressApiCall('wp/v2/info-box').then((data) => {
        console.log(data);
        setInfoBoxes(data);
      });
    }, []);

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Frontend Developer at Stripe",
      content: "Dave's mentorship transformed my career. In 6 months, I went from struggling with basic concepts to landing my dream job.",
      rating: 5
    },
    {
      name: "Mike Rodriguez",
      role: "Full Stack Developer at Shopify",
      content: "The personalized guidance and real-world project experience were game-changers for my development journey.",
      rating: 5
    },
    {
      name: "Emily Johnson",
      role: "Software Engineer at Microsoft",
      content: "Best investment I made in my career. Dave's insights into the industry are invaluable.",
      rating: 5
    }
  ];

  // const features = [
  //   {
  //     icon: <Users className="w-8 h-8" />,
  //     title: "1-on-1 Mentorship",
  //     description: "Personalized guidance tailored to your specific goals and learning style"
  //   },
  //   {
  //     icon: <Code className="w-8 h-8" />,
  //     title: "Real-World Projects",
  //     description: "Build portfolio-worthy applications that showcase your skills to employers"
  //   },
  //   {
  //     icon: <MessageCircle className="w-8 h-8" />,
  //     title: "24/7 Support",
  //     description: "Get help when you need it with our dedicated community and support channels"
  //   },
  //   {
  //     icon: <TrendingUp className="w-8 h-8" />,
  //     title: "Career Acceleration",
  //     description: "Learn the industry secrets that fast-track your journey to senior developer"
  //   }
  // ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <HomeHeader />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-500/20 text-purple-300 text-sm font-medium mb-8 animate-pulse">
              <Trophy className="w-4 h-4 mr-2" />
              {hero?.devs_helped}+ Developers Successfully Mentored
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              {hero?.hero_title}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              {hero?.hero_content}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                {hero?.hero_left_button_text}
                <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group border-2 border-purple-400 text-purple-400 px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-400 hover:text-white transition-all duration-300">
                {hero?.hero_right_button_text}
                <ChevronRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-bounce"></div>
        <div className="absolute top-1/3 right-10 w-16 h-16 bg-purple-500/20 rounded-full blur-xl animate-bounce delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-pink-500/20 rounded-full blur-xl animate-bounce delay-500"></div>
      </section>

      {/* Features Section */}
      <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {features?.features_title}
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {features?.features_content}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {infoBoxes?.map((infoBox: any) => {
                                        // Access the rendered content from the WordPress API response
                                        const title = infoBox.title?.rendered || '';
                                        
                                        return (
                                            <InfoBox 
                                                key={infoBox.id} 
                                                index={infoBox.id} 
                                                title={title} 
                                                icon={infoBox.acf?.icon.value || ''} 
                                                content={infoBox.acf?.blurb} 
                                            />
                                        );
                                    })}
            {/* {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))} */}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300">
                500+
              </div>
              <p className="text-xl text-gray-300">Developers Mentored</p>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300">
                95%
              </div>
              <p className="text-xl text-gray-300">Job Placement Rate</p>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300">
                3x
              </div>
              <p className="text-xl text-gray-300">Faster Career Growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-gray-300">
              Real developers, real results, real career transformations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-purple-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Join hundreds of developers who've accelerated their careers with personalized mentorship
          </p>
          
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-white mb-4">Free 30-Minute Consultation</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    Assess your current skill level
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    Create a personalized roadmap
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    Discuss career goals & challenges
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    No obligation, just value
                  </li>
                </ul>
              </div>
              <div>
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl mb-4">
                  <Calendar className="inline-block mr-2 w-5 h-5" />
                  Book Free Consultation
                </button>
                <p className="text-gray-400 text-sm">
                  Limited spots available each month
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                DevMentorDave
              </h3>
              <p className="text-gray-400 mb-6 max-w-md">
                Empowering junior developers to build successful careers through personalized mentorship and real-world guidance.
              </p>
              <div className="flex space-x-4">
                <button className="text-gray-400 hover:text-white transition-colors">Twitter</button>
                <button className="text-gray-400 hover:text-white transition-colors">LinkedIn</button>
                <button className="text-gray-400 hover:text-white transition-colors">GitHub</button>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Programs</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">1-on-1 Mentorship</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Career Coaching</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Technical Reviews</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Interview Prep</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Free Resources</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 DevMentorDave. All rights reserved. Built with passion for developer success.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}