import React, {  useState } from 'react'
import  "../styles/Home.css"

const Home = () => {
    const [data,setData]=useState([0,0,0,0,0,0,0,0,0])
    let [count,setCount]=useState(0)
    const [active,setActive]=useState([false,false,false,false,false,false,false,false,false])

    const handleClick=(e,i)=>{
        
        setData(prev => prev.map((e,index)=>{
            if(index==i && e==0){
                setCount(count++)
                setActive([...active,active[i]=true])
                return count
            }
            return e
        }))
        
        console.log(data);
        
    }

  return (
    <>
    <div className='container'>
        
            <div className='items-container'>
                {data?.map((e,i)=>{
                    return (
                        <div className={`${active[i] ? "box-active": "" } box`} onClick={(e)=>handleClick(e,i)}>{data[i]>0 && data[i]}</div>
                    )
                })}
            </div>

    </div>
            <br />
            <div>
                <button style={{background:"white"}} onClick={()=>{setData([0,0,0,0,0,0,0,0,0]);
                    setCount(0)
                }}>Clear</button>
            </div>
    </>
  )
}

export default Home