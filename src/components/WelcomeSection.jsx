/**
 * @returns {JSX.Element} Komponen welcome section
 */
const WelcomeSection = () => {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-orange-200 via-purple-300 to-purple-400 overflow-hidden rounded-l-2xl">
      <div className="absolute top-8 left-8 w-8 h-8 bg-white rounded-lg flex items-center justify-center transform rotate-45">
       <span className="transform -rotate-45"><img src="/public/logo.png" alt="" /></span>
      </div> 
      
      <div className="absolute bottom-32 left-12 z-10">
        <h1 className="text-white text-6xl font-bold leading-tight">
          Welcome<br />Back!
        </h1>
      </div>
    </div>
  );
};

export default WelcomeSection;