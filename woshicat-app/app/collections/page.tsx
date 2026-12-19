'use client';
import Image from "next/image";
import CoverHeader from "../components/ProductComps-Layouts/components/heroImageInsert";
import ProductCards from "../components/ProductComps-Layouts/product-cards";
import CollectionListing from "../components/collection-listings/collectionListing";
import { DarkMode } from "../components/toggles/Dark_Mode/darkModeContext";

const Collections = () => {
  const { darkMode } = DarkMode();
  
  return (
    <>
    <main className={`w-full flex flex-col relative ${darkMode ? 'bg-stone-900/95 dark-text' : 'light-text bg-white/95'}`}>
      <div className="relative w-full h-fit overflow-hidden absolute top-0 sticky">
        <CoverHeader
          src={'https://cdn.shopify.com/s/files/1/0901/4794/6795/files/Winter_Animation_Woshi_v2.gif?v=1797393825'} 
          alt={'Yoyo sno-yo-man gif with a snowy city scene next to a bus stop awning'}
          header={'Collections'}
          additional="object-cover object-[50%_50%]"
        />
        
      </div>
      <div className={`w-full mx-auto col-span-9 flex flex-col relative absolute top-0 rounded-lg ${darkMode ? 'bg-stone-900/95 dark-text' : 'light-text bg-white/95'}`}> 
        <div className="relative w-full mx-auto flex flex-col mb-2">
          <div className="absolute left-0 top-0 w-full flex justify-start">
            <Image
              src={'/media/corner-bright.png'}
              width={150}
              height={1}
              alt="Chinese style corner frame decoration/design"
              className=""
            />
          </div>
          <div className="col-span-9 md:text-xl flex justify-center items-center text-center px-20 my-8">
            <div className="w-full flex max-md:flex-col justify-center items-center md:gap-2">
              <Image 
                src={'/media/stickers/Desk Yoyo Sticker.png'}
                alt={'Yoyo the cat smiling slightly'}
                width={350}
                height={1}
                className="pointer-events-none"
              />
              <h2 className="text-xl lg:text-2xl">{`Designed in-house. Yoyo's happy you're here!`}</h2>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-full flex justify-end">
            <Image
              src={'/media/corner-bright.png'}
              width={150}
              height={1}
              alt="Chinese style corner frame decoration/design"
              className="rotate-180"
            />
          </div>
        </div>
        <div className="w-full mx-auto flex relative">
          {/* Begin section */}
            <div className="relative w-full mx-auto flex">
              <CollectionListing addClass="w-full h-full"/>
            </div>
          {/* End section */}
        </div>
        {/* Show All Products */}
        <ProductCards />
      </div>
    </main>
    </>
  );
}

export default Collections;