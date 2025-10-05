import React from 'react';
import Logo from 'next/image';

const Footer = () => {
  return (
    <>
        <footer className="footer-bg">
            <div className="container mx-auto px-4">
                <a href="/">
                    <Logo
                       src="/page-images/logo.svg" 
                       alt="Apply Digital" 
                       width={170} 
                       height={44}
                       className="mx-auto"
                    />
                </a>
            </div>
        </footer>
    </>
  )
}

export default Footer