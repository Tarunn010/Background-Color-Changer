import react, { useState } from 'react';

const App = ()=>{

  const[color , setcolor] = useState("black")

  return(
    
    <div className='w-full h-screen duration-200'
    style={{backgroundColor: color}}
    >

      <button className= 'absolute top-5 left-1/2 -translate-x-1/2 outline-none px-4 py-1 rounded-full text-black shadow-lg text-2xl font-semibold' style={{backgroundColor : 'pink'}} onClick={()=>{setcolor("black")}}>Default Color</button>
     
     <div className='text-white flex items-center justify-center min-h-screen text-8xl'>

      Background Changer 🎨

      </div>

      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>

       
       <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>

        <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'red'}} onClick={()=>{setcolor("red")}}> Red</button>

         <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'green'}} onClick={()=>{setcolor("green")}}> green</button>

          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'yellow'}} onClick={()=>{setcolor("yellow")}}> yellow</button>

           <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'grey'}} onClick={()=>{setcolor("grey")}}> grey</button>

            <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'purple'}} onClick={()=>{setcolor("purple")}}> purple</button>

             <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'orange'}} onClick={()=>{setcolor("orange")}}>orange</button>

              <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'blue'}} onClick={()=>{setcolor("blue")}}> blue</button>

               <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'brown'}} onClick={()=>{setcolor("brown")}}> brown</button>

                <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'crimson'}} onClick={()=>{setcolor("crimson")}}> crimson</button>

                 <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor : 'Chartreuse'}} onClick={()=>{setcolor("chartreuse")}}> Chartreuse</button>


       </div>

      </div>




    </div>

    
    
    
    
    
  )
}

export default App