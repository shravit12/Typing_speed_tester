export default function Header({ bestWpm }) {

 
  return (
    <div className="flex items-center justify-between py-6 px-6">
      
      {/* Left side */}
      <div className="flex items-center gap-3">
        <img
          src="/logo-large.svg"
          alt="Typing"
          className="w-50 h-20 object-contain"
        />
        
        
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 text-gray-600">
  
  <img
    src="/icon-personal-best.svg"
    alt="best"
    className="w-5 h-5"
  />

 <p>
          Personal Best:{" "}
          <span className="text-white">
            {bestWpm || 0} WPM
          </span>
        </p>

</div>
    </div>
  );
}