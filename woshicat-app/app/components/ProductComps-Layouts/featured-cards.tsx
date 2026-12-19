'use client';
// featured-cards.tsx
import React, { useEffect, useState } from 'react';
import { getImagesCloudinary } from '../cloudinaryImages/cloudinary';
import FadeInImage from '../transitions-navigation/FadeInImages';
import Image from 'next/image';
import ScrollingCarousel from '../carousels/Carousel';
import Loader from '../transitions-navigation/LoadingScreen';

interface FeaturedType {
    folder: string,
    auto?: boolean
}

const FeaturedPhotos:React.FC<FeaturedType> = ({ folder, auto }) => {
  const [photos, setPhotos] = useState<any[]>([]);
  const [error, setError] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  
  useEffect(() => {
    let cancelled = false;
    const date = Date.now() / 1000;
    const normalize = (r: any) => ({
      secure_url: r.secure_url,
      public_id: r.public_id,
      width: r.width,
      height: r.height,
      d_name: r.d_name ?? r.display_name,
      quality: 90,
    });

    const readCache = () => {
      try {
        const lastObtained = Number(localStorage.getItem("photos-max-age"));
        if (lastObtained < date) {
          localStorage.removeItem("featured-photos");
          return null;
        }
        const cached = localStorage.getItem("featured-photos");
        return cached ? JSON.parse(cached).map(normalize) : null;
      } catch {
        localStorage.removeItem("featured-photos");
        return null;
      }
    };

    const load = async () => {
      const cached = readCache();
      if (cached?.length) {
        setPhotos(cached);
        setLoading(false);
        console.log("cached photos obtained")
        return; // skip the network call; remove this to revalidate in the background
      }

      setLoading(true);
      try {
        if (cancelled) return;
        console.log("photos retrieved")
        const response = await getImagesCloudinary(folder);
        if (response.length > 0) {
          const photos = response.map(normalize);
          setPhotos(photos);
          localStorage.setItem("featured-photos", JSON.stringify(photos));
          localStorage.setItem("photos-max-age", (date + 604800).toString())
        } else {
          setError("Failed to fetch images");
        }
      } catch (e) {
        if (!cancelled) setError(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [folder]);

  if (error) {
    return <div className='flex h-32 w-full justify-center items-center'>{"Oops! Something happened on our end!"}</div>;
  }
  
  return (
    <>
      <FadeInImage>
        {loading ? ( <Loader /> )
          : 
          (
            <div className='relative w-full'>
              { photos.length > 0 && (
                  <ScrollingCarousel addClass="" numPerSlide={5} mobileSlide={2} autoPlay={auto!}>
                  {photos.map((image: any, index: number) => {
                      return (
                        <div className={`relative flex justify-center items-center w-full mx-auto aspect-9/10`} key={index}>
                            <Image 
                              src={image.secure_url}
                              alt={image.altText || 'images of prosperity/seredipity apparel and models'} 
                              width={image.width}
                              height={1}
                              className={`object-cover h-full`}
                              loading='eager'
                            />
                        </div>
                      )
                  })}
                  </ScrollingCarousel>
                )
              }
            </div>
          )
        }
      </FadeInImage>
    </>
  );
};

export default FeaturedPhotos;