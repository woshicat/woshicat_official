'use client';
import Collapse from "@/app/components/ProductComps-Layouts/components/collapse-item";
import { FAQ } from "@/app/about/faq/faqData";
import TransitionSlide from "@/app/components/transitions-navigation/transitionWipe";
import { DarkMode } from "@/app/components/toggles/Dark_Mode/darkModeContext";

const BrandFAQ = () => {
  const { darkMode } = DarkMode();
  return (
    <>
      <main className={`w-fit h-fit flex justify-center items-center grid grid-cols-1 py-20 ${darkMode ? 'bg-stone-900/95 dark-text' : 'bg-white/95 light-text'}`}>
        <div className="mx-auto flex flex-col w-full p-2 lg:w-1/2 h-fit">
          <div className="flex flex-col justify-center lg:justify-start w-full">
            <h1 className="text-5xl mb-8">Frequently Asked Questions:</h1>
          </div>
          
          {/* FAQ List */}
          {FAQ.map((question) => (
            <div className="flex flex-col justify-start w-full h-fit transition duration-300" key={question.link}>
              <Collapse classProp="text-base flex justify-start items-center" title={`${question.q}`}>
                <p className="mb-2 w-full flex justify-start text-start text-sm lg:text-base"> 
                  {question.a}
                </p>
              </Collapse>
            </div>
          ))}
          
        </div>
      </main>
      <TransitionSlide />
    </>
  );
}

export default BrandFAQ;
