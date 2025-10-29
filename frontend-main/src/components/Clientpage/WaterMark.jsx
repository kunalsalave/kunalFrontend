import React from "react";

const Watermark = ({ displayUsername, isModalOpen,message  }) => {
  const watermarkClasses = isModalOpen
    ? "hidden md:flex fixed z-40 bottom-4 right-4"
    : "fixed z-40 bottom-4 left-1/2 -translate-x-1/2 md:left-auto md:right-4 md:translate-x-0";

  return (
    <a
      href="https://socialaddress.ai"
      target="_blank"
      rel="noopener noreferrer"
      className={watermarkClasses}
    >
      <div
        className="
          bg-white rounded-[14px] shadow-lg flex items-start gap-2
          py-2 px-3 sm:px-4
          w-full max-w-[90vw] sm:max-w-[280px]
        "
      >
        {/* Icon */}
        <div className="flex-shrink-0 pt-0.5">
          <svg width="20" height="20" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
							<path d="M7.69531 21H9.93241" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M13.582 6.91797V11.4068" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M14.8319 1H4.91602" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M20.997 6.17587V4.34216C20.997 2.49666 19.565 1 17.7993 1H15.0762" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M6.16406 11.3313C6.23059 9.19001 7.9445 7.51068 9.99329 7.58021C11.9485 7.6462 13.5192 9.28782 13.5823 11.3313" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M21 5.31641V11.5871" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M13.5821 11.125C13.5155 13.2663 15.119 15.3392 17.1678 15.4088C19.2165 15.4783 20.9304 13.799 20.997 11.6577C20.9992 11.574 20.9992 11.4903 20.997 11.4067" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M14.5456 11.2706H14.5692C14.5952 9.81281 13.8623 8.39038 12.596 7.45703L12.5938 11.2682L14.5456 11.2706Z" fill="black" />
							<path d="M13.5801 11.2695L13.5823 11.4086C13.5158 13.5499 11.8019 15.2292 9.75312 15.1597C7.79791 15.0937 6.22721 13.4521 6.16406 11.4086V11.3308" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M8.82422 7.58077C8.82422 7.01157 9.25495 6.55078 9.78603 6.55078C10.3171 6.55078 10.7479 7.01157 10.7479 7.58077H8.82422Z" fill="black" />
							<path d="M5.17773 11.2695C5.17773 11.8387 5.61974 12.3007 6.16436 12.3007C6.70897 12.3007 7.15098 11.8387 7.15098 11.2695H5.17773Z" fill="black" />
							<path d="M5.17773 11.2694C5.17773 10.7002 5.61974 10.2383 6.16436 10.2383C6.70897 10.2383 7.15098 10.7002 7.15098 11.2694H5.17773Z" fill="black" />
							<path d="M1.98633 18.5424V4.55859" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M6.94056 1H5.18607C3.42029 1 1.98828 2.49666 1.98828 4.34216V5.17534" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M1.98633 18.543C2.36519 19.9984 3.61003 20.9989 5.1221 20.9989H7.90945" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
							<path d="M1 18.543C1 19.1181 1.44201 19.5847 1.98662 19.5847C2.53124 19.5847 2.97325 19.1181 2.97325 18.543H1Z" fill="black" />
							<path d="M1 18.5418C1 17.9667 1.44201 17.5 1.98662 17.5C2.53124 17.5 2.97325 17.9667 2.97325 18.5418H1Z" fill="black" />
						</svg>
        </div>

        {/* Text */}
        <span
		  className="
			    flex-1 text-xs sm:text-sm font-bold text-black leading-snug
			    font-inter whitespace-normal break-words
			  "
			>
			  {message ? (
			    message
			  ) : (
			    <>
			      Join {displayUsername} on <strong>SocialAddress</strong>
			    </>
			  )}
			</span>

      </div>
    </a>
  );
};

export default Watermark;
