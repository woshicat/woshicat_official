'use client';

import CollectionCards from "@/app/components/ProductComps-Layouts/collection-cards";

const MetroDaydreams = () => {
  
  return (
    <>
    <main className="flex justify-center w-screen grid grid-cols-8">
      {/* */}
      
      <div className="col-span-8">
        <div className="flex flex-col justify-center h-fit w-full" id='products'>
          <CollectionCards collectionHandle={'stationary-and-accessories'}/>
        </div>
      </div>
      
    </main>
    </>
  );
}

export default MetroDaydreams;