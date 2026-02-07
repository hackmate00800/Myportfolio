import React from 'react'

function Banners() {
  return (
    <div className='h-1/2 bg-[#450d84] relative'>
        <div className='absolute'>
            <svg width="1000" height="1000" xmlns="http://www.w3.org/2000/svg">
  <circle cx="10" cy="200" r="80" fill="#3498db" stroke="#2c3e50" stroke-width="5">
    
    <animate 
      attributeName="r" 
      values="80; 60; 80" 
      dur="2s" 
      repeatCount="indefinite" />

    <animate 
      attributeName="fill" 
      values="#3498db; #e74c3c; #3498db" 
      dur="2s" 
      repeatCount="indefinite" />
      
  </circle>
</svg>
        </div>
    <img 
    className='h-1/1 z-10 border border-amber-950 absolute'
    src="./src/assets/media/banner2.png" alt="" />

    </div>
  )
}

export default Banners