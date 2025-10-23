
import React from 'react';
import { SparkleIcon } from './icons';

interface LoaderProps {
    message: string;
}

const Loader: React.FC<LoaderProps> = ({ message }) => {
  return (
    <div className="absolute inset-0 bg-gray-900 bg-opacity-80 flex flex-col items-center justify-center z-50 backdrop-blur-sm">
      <SparkleIcon className="w-16 h-16 text-cyan-400 animate-pulse" />
      <p className="mt-4 text-lg font-semibold text-gray-200">{message}</p>
      <p className="text-sm text-gray-400">This can take a few moments...</p>
    </div>
  );
};

export default Loader;
