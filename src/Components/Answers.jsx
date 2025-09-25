import React, { useRef } from 'react'

const Answers = ({answers , selectedAnswer , answerState , onSelect}) => {
      const  suffledAnswers = useRef(); 
     if(!suffledAnswers.current){
      suffledAnswers.current = [...answers];
    suffledAnswers.current.sort(()=> Math.random() - 0.5 );
    }
  return (
     <ul id='answers'>
            {suffledAnswers.current.map((answer) => {
                const isSelected = selectedAnswer === answer;
                let cssclasses ='';
                if(answerState === 'answered' && isSelected){
                    cssclasses = 'selected';
                }

                if((answerState==='correct' || answerState ==='wrong') && isSelected){
                    cssclasses=answerState;
                }

                return (
                <li key={answer}
            className='answer'>
            <button onClick={() =>onSelect(answer)} className={cssclasses} disabled={answerState !== ''}>{answer} </button>
            </li> ); 
        } )}</ul>
  )
}

export default Answers