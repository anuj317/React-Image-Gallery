import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Card from './assets/Components/Card';
import Buttons from './assets/Components/Buttons';

const App = () => {
  //usestate
 const [userdata, setUserData] = useState([])

 const [index, setIndex] = useState(1)

 const getData = async ()=>{
  //API Calling (data fetching)
     const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
     setUserData(response.data);
  }

  // useEffect
  useEffect(function(){
    getData()
  },[index])

  let printUserData = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -traslate-y-1/2'>loading...</h3>
  if(userdata.length>0){
    printUserData = userdata.map(function(elem,idx){
      return (
          <div key={idx}>
            {/* cards */}
            <Card elem = {elem}/>
          </div>
      )
    })
  }
  return (
    
    <div className='bg-black overflow-auto h-screen  p-4 text-white'>
       {/* Heading */}
      <h1 className="text-3xl font-bold text-center mb-2">
        Image Gallery
      </h1>

      <p className="text-gray-400 text-center mb-8">
        Explore beautiful images from Lorem Picsum
      </p>

      <div className='flex flex-wrap gap-4 p-2'>
        {printUserData}

      </div>
      <div className='flex justify-center items-center p-4 gap-6'>

        {/* buttons */}
        <Buttons
         index={index}
         setIndex={setIndex}
         setUserData={setUserData}
         />
      </div>
    </div>
  );
}

export default App;
