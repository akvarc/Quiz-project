import React, { useState , useEffect } from 'react'
import Answers from './Answers';

const QuestionTimer = ({timeout , onTimeout , mode}) => {
 const [remainingtime,setRemainigtime] = useState(timeout);
 useEffect(()=>{
  console.log('SETTING TIMEOUT')
    const timer =  setTimeout(onTimeout, timeout);

    return ()=>{
      clearTimeout(timer);
    }
 },[timeout , onTimeout])


 useEffect(()=>{
  console.log('SETTING INTERVAL')
  const interval = setInterval(() => {

    setRemainigtime(prevRemainingtime => prevRemainingtime -100);
 }, 100);

 return ()=>{
  clearInterval(interval);
 };
},[])

 

  return (
  
    <progress id='question-time' max={timeout} value={remainingtime}
    className={mode} />
  )
}

export default QuestionTimer