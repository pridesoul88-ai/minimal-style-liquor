
import React from 'react';

interface AgeVerificationProps {
  onVerify: () => void;
}

const AgeVerification: React.FC<AgeVerificationProps> = ({ onVerify }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-black px-4">
      <div className="max-w-md w-full glass p-8 border border-brand-gold/20 rounded-lg text-center shadow-2xl">
        <div className="mb-6">
          <h1 className="font-serif text-4xl text-brand-gold mb-2">VINDARY</h1>
          <p className="text-brand-gold/60 text-sm tracking-widest uppercase">Premium Spirits</p>
        </div>
        
        <h2 className="text-2xl font-serif mb-4">Are you of legal drinking age?</h2>
        <p className="text-gray-400 mb-8 text-sm">
          You must be 18+ (or 21+ depending on your region) to enter this site.
          By clicking enter, you verify that you are of legal drinking age.
        </p>
        
        <div className="flex flex-col gap-3">
          <button
            onClick={onVerify}
            className="bg-brand-gold hover:bg-brand-amber text-black font-bold py-3 px-8 rounded transition-all duration-300 uppercase tracking-widest text-sm"
          >
            I am of legal age
          </button>
          <button
            onClick={() => window.location.href = 'https://google.com'}
            className="text-gray-500 hover:text-white text-sm transition-colors py-2"
          >
            I am under age
          </button>
        </div>
        
        <p className="mt-8 text-[10px] text-gray-600 uppercase tracking-tighter">
          Please drink responsibly
        </p>
      </div>
    </div>
  );
};

export default AgeVerification;
