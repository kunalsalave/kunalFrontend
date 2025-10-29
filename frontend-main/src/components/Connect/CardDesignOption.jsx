import { useEffect, useState, useRef } from "react";


const CardDesignOption = ({ image, title, onClick, isSelected }) => {
  const divRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setLoaded(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 } // load when 10% is visible
    );

    if (divRef.current) observer.observe(divRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className='flex flex-col items-center h-full'>
      <button
        onClick={onClick}
        className={`flex flex-col items-center w-28 h-[238px] border-2 rounded-[12px] bg-gray-100 shadow-sm overflow-hidden transition
          ${isSelected ? 'border-[#605BFF] ring-2 ring-[#DEDFFF]' : 'border-gray-300 hover:border-[#605BFF]'}
        `}
      >
        {/* Design area */}
        <div
        ref={divRef}
          className="relative flex-1 w-full h-full bg-no-repeat bg-top bg-cover"
          style={{ backgroundImage: loaded && image ? `url(${image})` : "none", }}
        >
          {/* Optional fallback or overlay content here */}
          {!loaded && <div className="absolute inset-0 bg-gray-200 animate-pulse" />}
        </div>

      </button>
      <div className={`w-full text-center py-2 text-sm font-medium ${isSelected ? 'text-blue-600' : 'text-gray-700'}`}>
        {title}
      </div>
    </div>
  );
};

export default CardDesignOption;