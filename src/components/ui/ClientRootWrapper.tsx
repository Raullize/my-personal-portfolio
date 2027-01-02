"use client"

import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ClickSpark from "./ClickSpark";
import LoadingScreen from './LoadingScreen';

const ClientRootWrapper = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      <LoadingScreen onLoadingComplete={handleLoadingComplete} />
      <div 
        style={{ 
          visibility: isLoading ? 'hidden' : 'visible',
          overflow: 'hidden'
        }}
        className="w-full overflow-x-hidden"
      >
        <MotionConfig reducedMotion="user">
          <ClickSpark
            sparkColor="#38bdf8"
            sparkSize={10}
            sparkRadius={15}
            sparkCount={8}
            duration={400}
            extraScale={1.0}
          >
            {children}
          </ClickSpark>
        </MotionConfig>
      </div>
    </>
  );
};

export default ClientRootWrapper; 