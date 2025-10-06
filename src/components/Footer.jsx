// import { Link } from 'react-router-dom'
// import { FaGithub } from 'react-icons/fa'
// import { GoCode, GoBrowser } from 'react-icons/go'

// const Footer = () => {
//   // Custom CSS for the animated border.
//   // For best practice, move this to your global CSS file (e.g., index.css).
//   const animationStyles = `
//     @keyframes rotate {
//       from {
//         transform: rotate(0deg);
//       }
//       to {
//         transform: rotate(360deg);
//       }
//     }
//     .animated-border-container {
//       position: relative;
//       padding: 3px; /* This padding creates the border thickness */
//       overflow: hidden;
//       border-radius: 0.8rem; /* Slightly larger than the inner card's radius */
//     }
//     .animated-border-container::before {
//       content: '';
//       position: absolute;
//       top: -50%;
//       left: -50%;
//       width: 200%;
//       height: 200%;
//       background: conic-gradient(
//         from 0deg,
//         #8B5CF6, /* Purple */
//         #FBBF24, /* Amber */
//         #EC4899, /* Pink */
//         #8B5CF6  /* Back to Purple */
//       );
//       animation: rotate 8s linear infinite;
//       z-index: 1;
//     }
//     .inner-card {
//       position: relative;
//       z-index: 2;
//       border-radius: 0.75rem; /* The inner card's border radius */
//     }
//   `

//   return (
//     <>
//       <style>{animationStyles}</style>
//       <footer className="bg-gray-50/75 pt-20 pb-10">
//         <div className="container mx-auto px-4">
//           {/* 1. Yellow Animated "Contribute" Card */}
//           <div className="animated-border-container mb-10">
//             <div className="inner-card bg-amber-50 p-10 shadow-lg text-center">
//               <h2 className="text-3xl font-bold text-gray-800">
//                 Become a Part of Our Growth
//               </h2>
//               <p className="text-amber-900/80 mt-2 mb-8 max-w-xl mx-auto">
//                 This project is open source. Help us improve the platform by
//                 contributing to our codebase.
//               </p>
//               <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//                 <a
//                   href="https://github.com/shivamsouravjha/stock-backend"
//                   className="flex items-center justify-center gap-3 w-full sm:w-auto bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:scale-105 transition-transform"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <GoCode size={20} />
//                   Contribute to Backend
//                 </a>
//                 <a
//                   href="https://github.com/shivamsouravjha/stock-frontend"
//                   className="flex items-center justify-center gap-3 w-full sm:w-auto bg-white border border-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg shadow-sm hover:bg-gray-100 hover:border-gray-400 transition-all"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <GoBrowser size={20} />
//                   Contribute to Frontend
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* 2. White Animated Main Footer Card */}
//           <div className="animated-border-container">
//             <div className="inner-card bg-white p-10 shadow-lg">
//               {/* Top Section: Brand and Links */}
//               <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8">
//                 <Link to={'/'} className="flex gap-3 items-center">
//                   <img src="/icon.png" alt="logo" width={40} height={40} />
//                   <h1 className="font-bold text-2xl text-gray-800">
//                     STOCKSIGHT
//                   </h1>
//                 </Link>
//                 <div className="flex items-center gap-6 text-gray-600 font-medium">
//                   <Link
//                     to="/"
//                     className="hover:text-purple-600 transition-colors"
//                   >
//                     Home
//                   </Link>
//                   <Link
//                     to="/ranking"
//                     className="hover:text-purple-600 transition-colors"
//                   >
//                     Stock Ranking
//                   </Link>
//                   <Link
//                     to="/agreement"
//                     className="hover:text-purple-600 transition-colors"
//                   >
//                     Agreement
//                   </Link>
//                 </div>
//               </div>

//               <hr className="border-gray-200" />

//               {/* Main Content Grid: About Us & Disclaimer */}
//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-8">
//                 <div>
//                   <h3 className="text-xl font-bold text-gray-800 mb-4">
//                     About Us
//                   </h3>
//                   <p className="text-gray-600">
//                     Our platform provides investors with insights into where
//                     mutual funds are investing their money. By leveraging mutual
//                     fund portfolio disclosures from Excel sheets or Gmail, we
//                     identify the stocks that mutual funds have invested in and
//                     provide detailed ratings based on multiple factors,
//                     including F-Score and overall performance. This tool helps
//                     investors track mutual fund stock allocations and assess the
//                     potential of individual stocks.
//                   </p>
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-bold text-gray-800 mb-4">
//                     Disclaimer
//                   </h3>
//                   <p className="text-sm text-gray-500">
//                     The information and ratings provided on this platform are
//                     for educational and informational purposes only and do not
//                     constitute financial advice. We are not a licensed financial
//                     entity. Users are strongly advised to consult with a
//                     certified financial professional before making any
//                     investments. By using this platform, you acknowledge that
//                     any decisions made are at your own risk.
//                   </p>
//                 </div>
//               </div>

//               <hr className="border-gray-200" />

//               {/* Bottom Section: Social and Copyright */}
//               <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8">
//                 <a
//                   href="https://github.com/shivamsouravjha"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-2 text-gray-500 hover:text-purple-600 transition-colors"
//                 >
//                   <FaGithub size={24} />
//                   <span>Follow Us on GitHub</span>
//                 </a>
//                 <p className="text-sm text-gray-500">
//                   ⓒ 2025 StockSight. All Rights Reserved.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </>
//   )
// }

// export default Footer


import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa';
import { GoCode, GoBrowser } from 'react-icons/go';

const Footer = () => {
  return (
    <footer className="bg-[#F5F5BC]/30 pt-20 pb-10">
      <div className="container mx-auto px-4">

        {/* 1. "Contribute" Card with New Brand Colors */}
        <div className="bg-[#2E8B57] rounded-xl shadow-lg p-10 mb-10 text-center">
            <h2 className="text-3xl font-bold text-white">Become a Part of Our Growth</h2>
            <p className="text-white/80 mt-2 mb-8 max-w-xl mx-auto">
              This project is open source. Help us improve the platform by contributing to our codebase.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
               <a
                href="https://github.com/shivamsouravjha/stock-backend"
                className="flex items-center justify-center gap-3 w-full sm:w-auto bg-[#4169E1] text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-[#3558C8] transition-colors"
                target="_blank" rel="noopener noreferrer"
              >
                <GoCode size={20} />
                Contribute to Backend
              </a>
               <a
                href="https://github.com/shivamsouravjha/stock-frontend"
                className="flex items-center justify-center gap-3 w-full sm:w-auto bg-white text-[#36454F] font-semibold py-3 px-6 rounded-lg shadow-sm hover:bg-gray-200 transition-colors"
                target="_blank" rel="noopener noreferrer"
              >
                <GoBrowser size={20} />
                Contribute to Frontend
              </a>
            </div>
        </div>

        {/* 2. Main Footer Card with New Brand Colors */}
        <div className="bg-white rounded-xl shadow-lg p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Column 1: Brand & About Us */}
            <div className="md:col-span-1">
              <Link to={'/'} className="flex gap-3 items-center mb-4">
                <img src="/icon.png" alt="logo" width={40} height={40} />
                <h1 className="font-bold text-2xl text-[#36454F]">STOCKSIGHT</h1>
              </Link>
              <p className="text-[#36454F]/90 text-base">
                An open-source platform providing data-driven insights into mutual fund investments to help you assess the potential of individual stocks.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:text-center">
              <h3 className="font-semibold text-[#2E8B57] mb-4 text-lg">Quick Links</h3>
              <ul className="space-y-3 text-[#36454F]">
                <li><Link to="/" className="hover:text-[#4169E1] transition-colors">Home</Link></li>
                <li><Link to="/stocks" className="hover:text-[#4169E1] transition-colors">Stock Ranking</Link></li>
                <li><Link to="/agreement" className="hover:text-[#4169E1] transition-colors">Agreement</Link></li>
              </ul>
            </div>
            
            {/* Column 3: Social */}
            <div className="md:text-right">
              <h3 className="font-semibold text-[#2E8B57] mb-4 text-lg">Follow Us</h3>
              <a href="https://github.com/shivamsouravjha" target="_blank" rel="noopener noreferrer" className="inline-block text-[#36454F] hover:text-[#4169E1] transition-colors">
                <FaGithub size={32} />
              </a>
            </div>
          </div>
          
          <hr className="my-8 border-gray-200" />

          {/* Disclaimer and Copyright */}
          <div className="text-center">
            <h3 className="font-semibold text-[#2E8B57] mb-3">Disclaimer</h3>
            <p className="text-sm text-[#36454F]/80 max-w-3xl mx-auto mb-6">
              All information is for educational purposes only and does not constitute financial advice. Investment decisions are made at your own risk. Always consult with a certified financial professional.
            </p>
            <p className="text-sm text-[#36454F]/70">
              ⓒ 2025 StockSight. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;