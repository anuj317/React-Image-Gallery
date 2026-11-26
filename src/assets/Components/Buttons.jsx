import { Opacity } from 'lucide';
import React from 'react';

const Buttons = ({ index, setIndex, setUserData }) => {
  return (
    <div className='flex justify-center items-center p-4 gap-6'>

      {/* Prev Button */}
      <button style={{opacity: index == 1?0.5 : 1}}
        className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        onClick={() => {
          if (index > 1) {
            setIndex(index - 1);
            setUserData([]);
          }
        }}
      >
        Prev
      </button>

      {/* Page Number */}
      <h4>Page {index}</h4>

      {/* Next Button */}
      <button
        className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        onClick={() => {
          setIndex(index + 1);
          setUserData([]);
        }}
      >
        Next
      </button>

    </div>
  );
};

export default Buttons;