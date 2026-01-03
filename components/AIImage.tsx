
import React, { useEffect, useState } from 'react';
import { generateProjectImage } from '../services/geminiService';
import { motion, AnimatePresence } from 'framer-motion';

interface AIImageProps {
  prompt: string;
  alt: string;
  className?: string;
}

const AIImage: React.FC<AIImageProps> = ({ prompt, alt, className }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchImage = async () => {
      setLoading(true);
      const url = await generateProjectImage(prompt);
      if (isMounted) {
        setImageUrl(url);
        setLoading(false);
      }
    };
    fetchImage();
    return () => { isMounted = false; };
  }, [prompt]);

  return (
    <div className={`relative overflow-hidden group ${className}`}>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-zinc-900 flex items-center justify-center"
          >
            <div className="w-8 h-8 border-2 border-zinc-700 border-t-zinc-500 rounded-full animate-spin" />
          </motion.div>
        ) : (
          <motion.img 
            key="image"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            src={imageUrl || ''} 
            alt={alt} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
        )}
      </AnimatePresence>
      {!loading && !imageUrl && (
        <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center">
          <span className="text-zinc-600 text-xs">Visual Unavailable</span>
        </div>
      )}
    </div>
  );
};

export default AIImage;
