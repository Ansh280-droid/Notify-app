import React, {useState,useEffect} from 'react'
import { Bookmark, Pin } from "lucide-react";

function Preloader() {
  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">
      <h1 className="text-4xl font-bold animate-pulse">Loading...</h1>
    </div>
  );
}


const App = () => {
  const [title, setTitle] = useState('')
  const [detailed, setdetailed] = useState('')
  const [task, setTask] = useState([])
  const [loading, setLoading] = useState(true);

   useEffect(() => {
    setTimeout(() => setLoading(false), 7000); // 3 sec preloader
  }, []);

  const submithandler=(e)=>{
    e.preventDefault()
   const copyTask=[...task];
   copyTask.push({title,detailed})
   setTask(copyTask)

    setTitle('');
    setdetailed('');
  }
  const deletenote=(idx)=>{
    const copyTask=[...task];
    copyTask.splice(idx,1)
    setTask(copyTask)
  }

  if (loading) {
    return <Preloader />;
  }

  return (
    <div className='h-screen lg:flex bg-black text-white '>
      <form  onSubmit= {(e)=>{
        submithandler(e)
      }
      }className='flex p-10 lg:w-1/2 items-start flex-col gap-4 ' >
        <h1 
      className="text-3xl font-bold flex items-center gap-2" 
      style={{ fontFamily: "cursive" }}
    >
      Notify
      <Pin className="w-6 h-6 text-pink-600" />
    </h1>
     {/*phela input*/}
        <input 
        type="text" 
        placeholder='Enter Notes Heading'
        className='px-5 py-2 font-medium border-2 w-full  outline-none rounded'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
        />
        {/* detailed input */}
       <textarea
         className='px-5 py-2  font-medium w-full h-32  border-2 outline-none rounded'
         placeholder='Enter Details here '
         value={detailed}
         onChange={(e)=>{
          setdetailed(e.target.value);
         }}
          />
          <button className='bg-white font-medium  active:bg-gray-300 text-black w-full px-5 py-2  outline-none rounded'>Add Notes</button>
          
      </form>
      <div className=' lg:w-1/2  lg:border-l-2 p-10' >
      <h1 className= "text-4xl font-bold flex items-center gap-2" style={{ fontFamily: "cursive" }}>Your Notes  <Bookmark size={35} strokeWidth={1.5} /></h1>
      <div className='flex flex-wrap gap-5 mt-6 items-start justify-start h-full overflow-auto'>
        {task.map(function(elem,idx){
          return <div key={idx} className="h-52  flex  justify-between flex-col items-start relative bg-cover w-40 rounded-xl px-4 pt-9 pb-4 text-black bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
            
            <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3> 
            <p className='mt-4 leading-tight text-xs font-semibold text-gray-700 break-word'>{elem.detailed}</p>
            <button onClick={()=>{
              deletenote(idx)
            }} className='w-full bg-red-500 cursor-pointer active:scale-95 text-white  py-1 text-xs rounded font-bold'>Delete</button>
            </div>
        })}
        
        </div>
      </div>
    </div>
  )
}

export default App