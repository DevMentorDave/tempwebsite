import React, { useState, useEffect } from 'react';
import { Icon, } from '@wordpress/icons';

interface InfoBoxProps {
    index: number;
    title: string;
    icon: string;
    content: string;
}

function useWordPressIcon(iconName: string) {
    const [icon, setIcon] = useState(null);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const loadIcon = async () => {
        try {
          const iconModule = await import(`@wordpress/icons/build-module/library/${iconName}.js`);
          console.log('iconModule', iconModule);
          setIcon(iconModule.default);
        } catch (error) {
          console.error(`Icon ${iconName} not found`);
        } finally {
          setLoading(false);
        }
      };
  
      loadIcon();
    }, [iconName]);
  
    return { icon, loading };
  }

export default function InfoBox({ index, title, icon, content }: InfoBoxProps) {
    console.log('content', content);
    const { icon: wpIcon  } = useWordPressIcon(icon);
    console.log('wpIcon', wpIcon);
    return (
        <div
        key={index}
        className="group bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl"
      >
        <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300">
          {icon}
          {/* <Icon icon={wpIcon} /> */}
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{content}</p>
      </div>
    );
}