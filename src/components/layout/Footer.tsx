import React from 'react';
import Logo from 'next/image';

const Footer = () => {
  return (
    <>
        <footer className="footer-bg">
            <div className="container mx-auto px-4">
                <Logo
                   src="/page-images/logo.svg" 
                   alt="Apply Digital" 
                   width={170} 
                   height={44}
                   className="mx-auto"
                />
            </div>
        </footer>
    </>
  )
}

export default Footer