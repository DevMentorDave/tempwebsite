"use client"

import React, { useState, useEffect } from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import { wordpressApiCall } from '../lib/wordpress';
import '../gutenburg-css.css';

export default function TemplatePage() {
  const [pageTitle, setPageTitle] = useState('');
  const [pageContent, setPageContent] = useState('');
  const [acf, setAcf] = useState<any>(null);
  const [image1, setImage1] = useState('');

  useEffect(() => {
    wordpressApiCall('wp/v2/pages?slug=template').then((data) => {
      console.log(data);
      setPageTitle(data[0].title.rendered);
      setPageContent(data[0].content.rendered);
      setAcf(data[0].acf);
      wordpressApiCall('wp/v2/media/' + data[0].acf.image_1).then((image) => {
        setImage1(image.source_url);
      });
    });
  }, []);

  return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Header />
        <div className="min-h-screen w-full flex flex-col bg-white pt-20">
            <div className="w-full max-w-4xl mx-auto px-4 py-8">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4 text-left">{pageTitle}</h1>
                <div className="text-left" dangerouslySetInnerHTML={{ __html: pageContent }} />
                <img src={image1} alt="" className="w-1/2 mx-auto" />
                <div className="text-left">{acf?.test_1}</div>
                <div className="text-right">{acf?.test_2}</div>
            </div>
        </div>
        <Footer />
      </div> 
    );
  }