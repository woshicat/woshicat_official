'use client';
import PeopleInfoCard from "../components/peoples/peoplesInfo";
import Image from "next/image";
import { DarkMode } from "../components/toggles/Dark_Mode/darkModeContext";

const About = () => {
  const { darkMode } = DarkMode();
  return (
    <>
    <main className={`relative w-full h-fit ${darkMode ? 'bg-stone-900/85' : 'bg-white/85'}`}>
      {/* */}
      <div className={`relative flex justify-center items-center max-lg:flex-col w-full h-full min-h-screen py-28`}>
        <div className={`w-full flex justify-start overflow-hidden bg-transparent absolute top-0`}>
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
        <div className="w-full absolute inset-0 z-[-1]">
          {/* {`About video or image`} */}
          <video 
            className={`h-full w-full object-cover`}
            autoPlay 
            loop 
            muted 
            playsInline={true} 
            data-v-f518367b="" 
            preload="metadata"
            
          >
              <source src="https://cdn.shopify.com/videos/c/o/v/7fdd2fb1cd27408cb3af0a3b0e068eed.mp4" type="video/mp4" data-v-f518367b="" />
          </video> 
        </div>

        <div className={`relative flex justify-start h-fit w-full ms-auto lg:w-1/2 lg:mx-auto flex-col p-4 gap-2 ${darkMode ? 'text-white' : 'text-black'}`}>
          
          <div className="flex flex-col items-start justify-start gap-3">
            <h1 className="text-xl lg:text-3xl font-bold">{`WoShi Cat:`}</h1>
            <h1 className="text-xl lg:text-3xl">{`What's beyond the cycle?`}</h1>
          </div>
          <section className="h-full flex flex-col justify-center items-center gap-2 text-lg lg:text-base">
            <p>
              {`WoShi Cat (我是貓) was founded as an exploration into the pocket where Taiwanese-inspired streetwear, frustration with the cyclical nature of corporate life, and a love of cats can intertwine. "Wǒ shì," or “I am" in Mandarin, is more than a self-introduction; it encompasses limitless multifaceted identities that can exist in tandem, whether professional or personal. No one is confined to playing only one role in life—not even a cat.`}
            </p>
            <p>
              {`Our team comprises a group of college friends now faced increasingly consequential work and life choices. We wanted to design clothing that playfully sympathizes with the difficulty of the post-grad life shift, and above all, to make something we'd have fun wearing. Our mascot, Yoyo, came to represent these life changes and hesitations.`}
            </p>
            <p>
              {`Yoyo and friends are newly-minted cat graduates taking on new jobs and life. Confronted with corporate trials that feel worlds apart from his college party days, Yoyo finds his routine unfulfilling and begins searching for something new. As a salary-cat in a human world, it won't be easy to forge a path outside the cycle, but he believes the journey will be worth it.`}
            </p>
          </section>
        </div>
        <div className={`w-full flex justify-end bg-transparent absolute bottom-0`}>
          <Image
            src={'/media/corner-bright.png'}
            width={120}
            height={1}
            alt="Chinese style corner frame decoration/design"
            className="me-auto -rotate-90"
          />
          <Image
            src={'/media/corner-bright.png'}
            width={120}
            height={1}
            alt="Chinese style corner frame decoration/design"
            className="ms-auto rotate-180"
          />
          
        </div>
      </div>
      
      {/* <div className="w-full flex flex-col justify-center lg:w-1/2 mx-auto">
        
        <PeopleInfoCard
          imageUrl="https://cdn.shopify.com/s/files/1/0901/4794/6795/files/shopifydc2025-02.jpg?v=1762923036"
          imageAlt="picture of alvin sitting at a desk slaving away"
          description={`alvin's the founder of woshi cat, and outsources his work to friendos (web dev here, this is true -wes)`}
          imgAlignment="left"
          name="alvin"
          title="founder/ceo/yoyo inspo"
        />

        <PeopleInfoCard
          imageUrl="https://cdn.shopify.com/s/files/1/0901/4794/6795/files/shopify_cd_2025-059.jpg?v=1764742990"
          imageAlt="picture of alvin sitting at a desk slaving away"
          description={`alvin's the founder of woshi cat, and outsources his work to friendos (web dev here, this is true -wes)`}
          imgAlignment="right"
          name="alvin"
          title="founder/ceo/yoyo inspo"
        />
      </div> */}
      
    </main>
    </>
  );
}

export default About;