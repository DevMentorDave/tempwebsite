import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { wordpressApiCall } from '../lib/wordpress';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menu, setMenu] = useState<any>(null);
  const [acf, setAcf] = useState<any>(null);

  useEffect(() => {
    wordpressApiCall('wp/v2/custom-menu?slug=main-menu').then((data) => {
      console.log(data);
      setMenu(data[0]);
    });

    wordpressApiCall('acf/v1/options').then((data) => {
      console.log('acf', data);
      setAcf(data);
    });
  }, []);

  return (<nav className={`fixed w-full z-50 bg-slate-900/95 backdrop-blur-md shadow-lg`}>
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
                    {/* <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">About</a>
                    <a href="#programs" className="text-gray-300 hover:text-white transition-colors duration-200">Programs</a>
                    <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors duration-200">Success Stories</a>
                    <a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-200">Contact</a> */}
                    
                    {menu?.acf?.custom_menu_items?.map((item: any) => {
                        return (
                            <a href={item.menu_item_url} className="text-gray-300 hover:text-white transition-colors duration-200">{item.menu_item_label}</a>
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
        </nav>);
}