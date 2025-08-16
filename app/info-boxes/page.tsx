"use client"

import React, { useState, useEffect } from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import { wordpressApiCall } from '../lib/wordpress';
import InfoBox from '../components/infoBox';

export default function InfoBoxesPage() {
    const [infoBoxes, setInfoBoxes] = useState<any>(null);

    useEffect(() => {
        wordpressApiCall('wp/v2/info-box').then((data) => {
          console.log(data);
          setInfoBoxes(data);
        });
      }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <Header />
            <div className="min-h-screen w-full flex flex-col bg-white pt-20">
            <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
                <div className="max-w-7xl mx-auto">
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
                    </div>
                </div>
            </section>
            </div>
            <Footer />
        </div>
    );
}