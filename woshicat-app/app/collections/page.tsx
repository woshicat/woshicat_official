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
        <div className="relative w-full mx-auto flex flex-col">
          <div className="w-full flex justify-center">
            <Image
              src={'/media/corner-bright.png'}
              width={120}
              height={1}
              alt="Chinese style corner frame decoration/design"
              className="me-auto"
            />
            <Image
              src={'/media/corner-bright.png'}
              width={120}
              height={1}
              alt="Chinese style corner frame decoration/design"
              className="ms-auto rotate-90"
            />
          </div>
          <div className="col-span-9 flex justify-center items-center text-center w-9/10 mx-auto">
            <div className="relative w-full mx-auto flex">
              <CollectionListing addClass="w-full h-full"/>
            </div>
          </div>
          <div className=" w-full flex justify-center">
            <Image
              src={'/media/corner-bright.png'}
              width={120}
              height={1}
              alt="Chinese style corner frame decoration/design"
              className="rotate-270 me-auto"
            />
            <Image
              src={'/media/corner-bright.png'}
              width={120}
              height={1}
              alt="Chinese style corner frame decoration/design"
              className="rotate-180 ms-auto"
            />
          </div>
        </div>
        <div className="w-full mx-auto flex relative">
          {/* Begin section */}
            <div className="relative w-full mx-auto flex">
              {/* <CollectionListing addClass="w-full h-full"/> */}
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