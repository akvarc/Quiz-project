import React from 'react'
import QUESTIONS from "../question.js";
import quizcomplete from "../assets/quiz-complete.png";
const Summary = ({userAnswers}) => {


  return (
    <div id="summary">
        <img src={quizcomplete} alt="Trophy icon" />
        <h2>Quiz Completed</h2>
        <div id='summary-stats'>
            <p>
                <span className='Number'></span>
                <span className='text'>Skipped</span>
            </p>
            <p>
                <span className='Number'></span>
                <span className='text'>Answerd Correctly</span>
            </p>
            <p>
                <span className='Number'></span>
                <span className='text'>Answered Incorrectly</span>
            </p>
        </div>
        <ol>
            {userAnswers.map((answer , index)=>{ return (<li key={answer}>
                <h3>{index + 1}</h3>
                <p className='question'>{QUESTIONS[index].text}</p>
                <p className='user-answer'>{answer}</p>
            </li>);})}
            
        </ol>
      </div>
  )
}

export default Summary