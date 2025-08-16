
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { wordpressApiCall } from '../lib/wordpress';

export default function HomeHeader() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    const [menu, setMenu] = useState<any>(null);
    const [acf, setAcf] = useState<any>(null);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    
    useEffect(() => {
        wordpressApiCall('wp/v2/custom-menu?slug=main-menu').then((data) => {
          setMenu(data[0]);
        });
    
        wordpressApiCall('acf/v1/options').then((data) => {
          setAcf(data);
        });
      }, []);

    return (
    <>{/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {acf?.site_name}
                </h1>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {menu?.acf?.custom_menu_items?.map((item: any, index: number) => {
                        return (
                            <a href={item.menu_item_url} key={index} className="text-gray-300 hover:text-white transition-colors duration-200">{item.menu_item_label}</a>
                        );
                    })}
                <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105">
                  Start Your Journey
                </button>
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-400 hover:text-white focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#about" className="text-gray-300 hover:text-white block px-3 py-2 text-base">About</a>
              <a href="#programs" className="text-gray-300 hover:text-white block px-3 py-2 text-base">Programs</a>
              <a href="#testimonials" className="text-gray-300 hover:text-white block px-3 py-2 text-base">Success Stories</a>
              <a href="#contact" className="text-gray-300 hover:text-white block px-3 py-2 text-base">Contact</a>
              <button className="w-full text-left bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-2 mt-2 rounded-lg">
                Start Your Journey
              </button>
            </div>
          </div>
        )}
      </nav>
      </>);
}