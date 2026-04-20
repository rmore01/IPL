import React from 'react';
import Button from '../common/Button';
import bannerImage from '../../assets/ipl_banner_1400x400.svg';
import mobileBanner from '../../assets/ipl_banner_mobile_390x520.svg';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      {/* <div className="container mx-auto text-center"> */}
        {/* <h2 className="text-4xl font-bold mb-4">Welcome to IPL T20</h2>
        <p className="text-xl mb-8">Experience the thrill of cricket with live scores, AI insights, and more!</p>
        <Button>Explore Matches</Button> */}
        <img src={bannerImage} alt="IPL T20 Banner" className="hidden md:block mx-auto w-full max-w-full object-cover" />  
        <img src={mobileBanner} alt="IPL T20 Banner" className="mx-auto w-full max-w-full object-cover md:hidden" />  
      {/* </div> */}
    </section>
  );
};

export default Hero;