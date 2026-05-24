import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")

  const [task, setTask] = useState([])


  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task]; 

    copyTask.push({title, details})

    setTask(copyTask);
    
    setTitle("");
    setDetails("");
  }

  const deleteHandler = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);     
  }

  return (
    <div className='min-h-screen lg:flex bg-black text-white '>
      <form  onSubmit={(e)=>{
        submitHandler(e);
      }} 
      className='flex gap-3 p-10 h-100vh lg:w-1/2 flex-col items-start ' >

        <h1 className='text-4xl font-bold mb-1'>Add Note</h1> 

           {/* first input for heading */}

          <input 
            type="text" 
            placeholder='Enter Notes heading' 
            className='px-5 py-2 w-full font-medium border-2 outline-none rounded '
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              
            }}
          />

          {/* Details of that heading */}

          <textarea 
            type="text" 
            placeholder='Write Details' 
            className='px-5 h-32 w-full py-2 font-medium flex flex-row items-start border-2 outline-none rounded '
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
          />

          <button className='bg-white text-black font-medium w-full px-5 py-2 active:scale-95 outline-none rounded'>Add Notes</button>

      </form>

      <div className='lg:w-1/2 lg:border-l-2 p-10'>

        <h1 className='text-lg font-bold'>Recent Notes</h1>

        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
          {task.map((elem,idx)=>{
            return (
              <div key={idx} className='flex justify-between flex-col items-start relative min-h-52 w-40 text-black rounded-xl bg-cover pt-9 pb-4 px-4 bg-[url("https://static.vecteezy.com/system/resources/thumbnails/037/152/684/small_2x/sticky-note-paper-background-free-png.png")] '>
                <div>
                  <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                  <p className='mt-3 pb-2 leading-tight text-xs font-medium text-gray-600'>{elem.details}</p>
                </div>
                <button onClick={()=>{
                  deleteHandler(idx);
                }} className='w-full bg-gray-950 py-1 text-xl rounded font-bold text-white cursor-pointer active:scale-95 outline-none'>Delete</button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default App
