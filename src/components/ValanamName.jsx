import React from 'react';

export default function ValanamName({ upper = false, sizeClassName = 'text-[0.75em]', supClassName = '' }) {
  return (
    <>
      {upper ? 'VALANAM' : 'Valanam'}
      <sup
        className={`${sizeClassName} font-inter font-medium tracking-normal leading-none align-super ml-[0.03em] ${supClassName}`}
      >
        ™
      </sup>
    </>
  );
}
