'use client';
import React from 'react';
import Image from 'next/image';
import './SpecialBanner.css';

const SpecialBanner = () => {
  return (
    <div className="special-banner-wrapper">
      <div className="banner-container">
        <Image
          src="/women's day banner JZ.webp"
          alt="Women's Day Special"
          width={4568}
          height={1040}
          className="special-banner-img"
        />
      </div>
    </div>
  );
};

export default SpecialBanner;
