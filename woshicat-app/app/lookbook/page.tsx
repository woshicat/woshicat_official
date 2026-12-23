'use client'
// Set link to routed pages for individual items here
import LookBookCover from '../components/cloudinaryImages/lookbookCovers';
import Image from 'next/image';

const LookbookHome = () => {

  return (
    <>
    <div className='relative w-full h-fit mt-[70px]'>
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
      <section className='w-9/10 mx-auto flex max-lg:flex-col gap-3'>
        <div className={`relative absolute left-0 w-full lg:w-1/2 h-fit flex justify-center items-center overflow-hidden rounded-l-lg`}>
          <LookBookCover 
            photoSrc={'https://cdn.shopify.com/s/files/1/0901/4794/6795/files/shopify_cd_2025-029.jpg?v=1759768048'}
            photoAlt={'Duo wearing the Serendipity Hoodie.'}
            title={'Tàijí 太極 - Fall 2025'}
            link={'/lookbook/taiji-2025'}
            classExtra='h-full'
          />
        </div>
        <div className='relative absolute right-0 w-full lg:w-1/2 h-fit flex justify-center items-center overflow-hidden rounded-r-lg'>
          <LookBookCover 
            photoSrc={'https://cdn.shopify.com/s/files/1/0901/4794/6795/files/woshi-hermanpark-08.jpg?v=1759898843'}
            photoAlt={'Two models wearing MD shirts sitting on a ledge.'}
            title={'Metro Daydreams - Fall 2024'}
            link={'/lookbook/metro-daydreams'}
            classExtra='h-full'
          />
        </div>
      </section>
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
    </>
  );
}

export default LookbookHome;