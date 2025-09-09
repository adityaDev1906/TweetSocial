import React from 'react'

function SidePanel() {
  return (
    <div>
        <div className="search">
            <input type="text" className='w-[92%] rounded-full bg-black text-white px-4 py-2 m-3' placeholder='Search' />
        </div>
        <div className="whats m-3 bg-gray-900 text-white w-[92%] py-5 px-2 rounded-xl space-y-3">
            <h1 className='text-xl font-bold'>Whats Happening</h1>
            <div className='item my-3 px-4 p-3 hover:bg-gray-800 cursor-pointer'>
                <div className='text-sm text-gray-300'>ICC World Cup 
                </div>
                <div className='font-bold'>#Cricket</div>
                <div>40.2k Posts</div>
            </div>
            <div className='item my-3 px-4 p-3 hover:bg-gray-800 cursor-pointer'>
                <div className='text-sm text-gray-300'>Trending in India 
                </div>
                <div className='font-bold'>#Chai aur Code</div>
                <div>20.4k Posts</div>
            </div>
            <div className='item my-3 px-4 p-3 hover:bg-gray-800 cursor-pointer'>
                <div className='text-sm text-gray-300'>Full Stack course React+Java
                </div>
                <div className='font-bold'>#Sigma Course</div>
                <div>12.8k Posts</div>
            </div>
            <div className='item my-3 px-4 p-3 hover:bg-gray-800 cursor-pointer'>
                <div className='text-sm text-gray-300'>Software Developer 
                </div>
                <div className='font-bold'>#CodeWithDevAditya</div>
                <div>60.4k Posts</div>
            </div> 
        </div>
        
        <div className="who m-3 bg-gray-900 text-white w-[92%] py-5 px-2 rounded-xl space-y-3">
            <h1 className='text-xl font-bold'>Who To Follow</h1>
            <div className='item my-2 px-4 p-3 space-y-4'>
                <div className='font-bold cursor-pointer'>CodeWithHarry  <span>
                    <button className="bg-blue-400 text-white px-3  rounded hover:bg-blue-600 focus:outline-none focus:ring-2">Follow</button></span>
                </div>
                <div className='font-bold cursor-pointer'>Tiger Shroff <span>
                <button className="bg-blue-400 text-white px-3  rounded hover:bg-blue-600 focus:outline-none focus:ring-2">Follow</button></span>
                </div>
                <div className='font-bold cursor-pointer'>Hritik Roshan <span>
                <button className="bg-blue-400 text-white px-3  rounded hover:bg-blue-600 focus:outline-none focus:ring-2">Follow</button></span>
                </div>
                <div className='font-bold cursor-pointer'>Katerina Kaif <span>
                <button className="bg-blue-400 text-white px-3  rounded hover:bg-blue-600 focus:outline-none focus:ring-2">Follow</button></span>
                </div>
                <div className='text-blue-600 my-2'>Show More</div>
            </div> 
        </div>
    </div>
  )
}

export default SidePanel