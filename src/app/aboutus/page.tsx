// "use client";

// import { FaEnvelope, FaLinkedin, FaInstagram } from "react-icons/fa";
// import React, { useEffect, useRef } from "react";
// import { Button } from "@/src/components/common/Button";
// import { useRouter } from "next/navigation";

// const AboutUs = () => {
//   const router = useRouter();

//   const handleClick = () => {
//     router.push("/contactus");
//   };

//   // slider 
//   const scrollRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const container = scrollRef.current;
//     if (!container) return;
  
//     const scrollStep = 1;
//     const direction = 1;
  
//     const scroll = () => {
//       if (!container) return;
  
//       container.scrollLeft += scrollStep * direction;
  
//       // Loop logic
//       if (container.scrollLeft + container.clientWidth >= container.scrollWidth) {
//         container.scrollLeft = 0;
//       }
//     };
  
//     const interval = setInterval(scroll, 20); // 50fps approx
  
//     return () => clearInterval(interval);
//   }, []);
  


//   return (
//     <div className="flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-6">
//       {/* Our Story Section */}
//       <div className="w-full max-w-6xl bg-white p-6 sm:p-8 rounded-xl mb-12">
//         <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
//           <span className="text-[#364697]">Our</span>
//           <span className="text-[#AE4A84]"> Story</span>
//         </h2>
//         <p className="text-[#20A397] mb-6 text-sm sm:text-base">
//           Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
//           vulputate dui ac nisi facilisis, ut dapibus tortor suscipit.
//         </p>
//         <div
//           className="w-full h-48 sm:h-64 md:h-80 bg-cover bg-center rounded-lg mb-6"
//           style={{ backgroundImage: "url('/aboutus.png')" }}
//         ></div>
//         <p className="text-[#20A397] mb-6 text-sm sm:text-base">
//           Welcome to Company Name, where innovation meets excellence... (rest of your message) Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
//           vulputate dui ac nisi facilisis, ut dapibus tortor suscipit. Proin
//           fermentum viverra velit, in lacinia tortor tempor at. Welcome message
//           from the founder, describing the company mission and vision.Welcome to
//           Company Name, where innovation meets excellence. As the founder, I am
//           proud to lead a team dedicated to pushing boundaries and delivering
//           impactful solutions. Our mission is to create exceptional experiences
//           and drive success for our clients through cutting-edge technology and
//           creative strategies. We believe in fostering meaningful connections
//           and empowering businesses to thrive in a constantly evolving digital
//           landscape. Our vision is to be a trusted partner, transforming
//           challenges into opportunities and shaping a brighter future through
//           collaboration and innovation. Together, we strive to make a difference
//           and redefine what possible.
//         </p>
//       </div>

//       {/* Founder Message Section */}
//       <div className="w-full max-w-6xl bg-white p-6 sm:p-8 rounded-xl mb-12">
//         <h2 className="text-center text-2xl sm:text-3xl font-bold mb-6">
//           <span className="text-[#DE873C]">Founder</span> Message
//         </h2>
//         <p className="text-[#111111] mb-6 text-sm sm:text-base">
//           {/* Optional founder message text */}
//         </p>
//         <div
//           className="w-full h-48 sm:h-64 md:h-80 bg-cover bg-center rounded-lg"
//           style={{ backgroundImage: "url('/aboutus1.png')" }}
//         ></div>
//       </div>

//       {/* Our Team Section */}
//       <div className="w-full max-w-6xl bg-white p-6 sm:p-8 rounded-xl mb-12">
//       <h2 className="text-center text-2xl sm:text-3xl font-bold mb-6">
//         <span className="text-[#111111]">Our</span>
//         <span className="text-[#364697]"> Team</span>
//       </h2>

//       {/* Scrollable on mobile, grid on desktop */}
//       <div
//         ref={scrollRef}
//         className="flex sm:grid sm:grid-cols-2 md:grid-cols-3 gap-6 overflow-x-auto sm:overflow-visible no-scrollbar scroll-smooth"
//       >
//         {[1, 2, 3, 4, 5, 6].map((i) => (
//           <div
//             key={i}
//             className="min-w-[250px] sm:min-w-0 bg-white p-4 sm:p-6 shadow-lg rounded-lg text-center flex-shrink-0"
//           >
//             <div
//               className="w-full h-44 sm:h-52 bg-cover bg-center rounded-md mb-4"
//               style={{ backgroundImage: `url('/about/team${i}.png')` }}
//             ></div>
//             <h3 className="text-lg font-semibold">Name {i}</h3>
//             <p className="text-sm text-gray-600">Job Role {i}</p>
//             <div className="flex justify-center gap-4 mt-3 text-xl">
//               <a href={`mailto:email${i}@example.com`} className="text-blue-600">
//                 <FaEnvelope />
//               </a>
//               <a href={`https://linkedin.com/in/member${i}`} className="text-blue-600">
//                 <FaLinkedin />
//               </a>
//               <a href={`https://instagram.com/member${i}`} className="text-pink-600">
//                 <FaInstagram />
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>

//       {/* Get In Touch Section */}
//       <div className="w-full max-w-6xl bg-[#FFE3CA] p-6 sm:p-8 rounded-xl mb-12 flex flex-col sm:flex-row items-center justify-between relative min-h-[400px]">
//   <div className="text-center sm:text-left sm:ml-10">
//     <h2 className="text-2xl sm:text-3xl font-bold mb-4 my-6 sm:my-10">
//       Get In Touch To Reach Out Today For
//       <span className="block mt-3 sm:mt-5 text-lg sm:text-xl text-[#20A397]">
//         Exciting Opportunities!
//       </span>
//     </h2>
//     <Button
//       onClick={handleClick}
//       className="bg-[#364697] text-white px-6 py-2 rounded-lg mt-4"
//     >
//       Contact With Us
//     </Button>
//   </div>
//   <div
//     className="w-14 h-14 sm:w-22 sm:h-22 bg-cover bg-center absolute right-[-15px] top-[-15px] rounded-br-xl"
//     style={{ backgroundImage: "url('/aboutus3.png')" }}
//   ></div>
// </div>

//     </div>
//   );
// };

// export default AboutUs;


import React from 'react';

const AboutUs = () => {
  return (
    <div className="container mx-auto p-6">
      {/* About Spacely Section */}
      <section className="mb-8">
        <h1 className="text-4xl font-bold text-center mb-6">About Spacely</h1>
        <p className="text-lg leading-relaxed mb-6">
          At Spacely, we believe the right space can spark ideas, fuel creativity, and turn any gathering into something extraordinary.
          That’s why we’ve built a platform that connects people with inspiring venues for everything from photo shoots and offsites
          to workshops, parties, and productions. We also believe that every space has the potential to earn. Whether it’s a stylish loft,
          a cozy studio, or a one-of-a-kind backyard, Spacely empowers space owners to unlock the value of their properties.
        </p>
        <p className="text-lg leading-relaxed mb-6">
          If you own a creative or aesthetic venue, Spacely offers a simple and powerful way to turn it into a revenue-generating opportunity.
          With carefully curated listings, transparent pricing, and flexible booking tools, we make the process smooth for both guests and hosts.
          Our platform is designed to remove the friction from space-sharing—so you can focus on creating, hosting, and earning.
        </p>
      </section>

      {/* Mission and Vision Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
        <p className="text-lg leading-relaxed mb-4">
          To make inspiring spaces accessible to everyone, and to help every space reach its full potential.
        </p>
        <h2 className="text-3xl font-semibold mb-4">Our Vision</h2>
        <p className="text-lg leading-relaxed mb-4">
          To redefine how the world discovers, shares, and benefits from space.
        </p>
      </section>
    </div>
  );
};

export default AboutUs;
