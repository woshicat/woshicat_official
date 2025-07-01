'use client'
// Set link to routed pages for individual items here
import React from 'react';
import Image from 'next/image';
import FadeInImage from '../components/transitions-navigation/FadeInImages';
import Square from '../components/bento-layout/square';
import CoverHeader from '../components/ProductComps-Layouts/heroImageInsert';

const LookbookHome = () => {
  return (
    <>
    <div className='relative w-full h-full flex flex-col justify-center'>
      <div className="relative w-full h-64 overflow-hidden">
        <CoverHeader
          src={'/media/collections-page/sk1.jpg'} 
          alt={'models pointing out and wearing woshi cat shirts'}
          header={'Lookbook'}
          additional="object-cover inset-0 w-full object-[50%_30%]"
        />
        
      </div>
      <div className='mx-auto w-full md:w-4/5 grid grid-cols-2 p-1 md:grid-cols-3 gap-2'>
        <section className="relative w-full" id='item-1'>
          <FadeInImage>
            <Square
              link={'/lookbook/metro-daydreams'}
              collectionName='2024 - Metro Daydreams'
              shopNow={false}
            >
              <Image 
                src={'https://res.cloudinary.com/woshicat-official/image/upload/v1728785341/D2_Large_wr3ehr.jpg'}
                alt={'Guy standing with morning commute shirt back facing.'}
                width={1000}
                height={1}
                className='object-cover aspect-square w-full'
              />
              
            </Square>
            
          </FadeInImage>
        </section>
        <section className="relative w-full aspect-square" id='item-2'>
          <FadeInImage>
            <Square
              link={'/lookbook/ego-diffraction'}
              collectionName='2025 - Ego Diffraction'
              shopNow={false}
            >
              <Image 
                src={'/media/lookbook grid/MD_Cover_Lookbook.jpeg'}
                alt={'Guy standing with 506 train shirt back facing.'}
                width={1000}
                height={1}
                className='object-cover aspect-square w-full'
              />
              
            </Square>
            
          </FadeInImage>
        </section>
      </div>
    </div>
    </>
  );
}

export default LookbookHome;