// import React, { useRef, useState } from 'react'
// import "./Quiz.css"
// import { data } from '../../assets/data';

// export const Quiz = () => {
//     let [index,setIndex] = useState(0);
//     let [question,setQuestion] = useState(data[index]);
//     let [lock,setLock] = useState(false);
//     let [score,setScore] = useState(0);
//     let [result,setResult] = useState(false);

//     let option1 = useRef(null);
//     let option2 = useRef(null);
//     let option3 = useRef(null);
//     let option4 = useRef(null);
//     let option_arr = [option1,option2,option3,option4];
 
//     const checkAns = (e,answer) =>{
//         if(lock === false){
//             if(question.ans == answer){
//                 e.target.classList.add("correct")
//                 setLock(true);
//                 setScore(prev=>prev+1);
//             }else{
//                 e.target.classList.add("incorrect")
//                 setLock(true);
//                 option_arr[question.ans-1].current.classList.add("correct");
//             }
//         }
//     }

//     const next = () => {
//         if(lock === true){
//             if(index == data.length -1){
//                 setResult(true);
//                 return 0;
//             }
//             setIndex(++index);
//             setQuestion(data[index]);
//             setLock(false);
//             option_arr.map((option)=>{
//                 option.current.classList.remove("incorrect");
//                 option.current.classList.remove("correct");
//                 return null;
//             })
//         }
//     }

//     const reset = () => {
//         setIndex(0);
//         setLock(false);
//         setQuestion(data[0]);
//         setScore(0);
//         setResult(false)
//     }

//   return (
//     <div className='container'>
//         <h1>Quiz App</h1>
//         <hr/>
//         {result?<></>:
//             <>
//                 <h2>{index+1}. {question.question}</h2>
//                 <ul>
//                     <li ref={option1} onClick={(e)=>{checkAns(e,1)}}>{question.option1}</li>
//                     <li ref={option2} onClick={(e)=>{checkAns(e,2)}}>{question.option2}</li>
//                     <li ref={option3} onClick={(e)=>{checkAns(e,3)}}>{question.option3}</li>
//                     <li ref={option4} onClick={(e)=>{checkAns(e,4)}}>{question.option4}</li>
//                 </ul>
//                 <button onClick={next}>Next</button>
//                 <div className='index'>{index+1} of {data.length} questions</div>
            
//             </>
//         }
//         {result?
//         <>
//             <h2>You Scored {score} out of {data.length}</h2>
//             <button onClick={reset}>Reset</button>

//         </> : <></>
//         }

//     </div>
//   )
// }

import React, { useEffect, useRef, useState } from "react";
import "./Quiz.css";

export const Quiz = () => {
  const [data, setData] = useState([]); // 👈 holds your formatted questions
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(null);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const option1 = useRef(null);
  const option2 = useRef(null);
  const option3 = useRef(null);
  const option4 = useRef(null);
  const option_arr = [option1, option2, option3, option4];

  // 🧠 Fetch API data and convert it
  useEffect(() => {
    fetch("https://opentdb.com/api.php?amount=20&category=9&difficulty=medium&type=multiple")
      .then((res) => res.json())
      .then((apiData) => {
        const formatted = apiData.results.map((item) => {
          const options = [...item.incorrect_answers, item.correct_answer];
          options.sort(() => Math.random() - 0.5); // randomize

          return {
            question: decodeHtml(item.question),
            option1: decodeHtml(options[0]),
            option2: decodeHtml(options[1]),
            option3: decodeHtml(options[2]),
            option4: decodeHtml(options[3]),
            ans: options.indexOf(item.correct_answer) + 1, // correct option number
          };
        });

        setData(formatted);
        setQuestion(formatted[0]);
      })
      .catch((err) => console.error("Error fetching quiz:", err));
  }, []);

  // 🔡 Decode HTML entities from API
  const decodeHtml = (text) => {
    const parser = new DOMParser();
    return parser.parseFromString(text, "text/html").body.textContent;
  };

  const checkAns = (e, answer) => {
    if (!lock && question) {
      if (question.ans === answer) {
        e.target.classList.add("correct");
        setScore((prev) => prev + 1);
      } else {
        e.target.classList.add("incorrect");
        option_arr[question.ans - 1].current.classList.add("correct");
      }
      setLock(true);
    }
  };

  const next = () => {
    if (lock) {
      if (index === data.length - 1) {
        setResult(true);
        return;
      }
      const nextIndex = index + 1;
      setIndex(nextIndex);
      setQuestion(data[nextIndex]);
      setLock(false);
      option_arr.forEach((option) => {
        option.current.classList.remove("incorrect", "correct");
      });
    }
  };

  const reset = () => {
    setIndex(0);
    setLock(false);
    setScore(0);
    setResult(false);
    setQuestion(data[0]);
  };

  if (!question) return <h2 className="container">Loading...</h2>;

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />
      {result ? (
        <>
          <h2>You Scored {score} out of {data.length}</h2>
          <button onClick={reset}>Reset</button>
        </>
      ) : (
        <>
          <h2>{index + 1}. {question.question}</h2>
          <ul>
            <li ref={option1} onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
            <li ref={option2} onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
            <li ref={option3} onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
            <li ref={option4} onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
          </ul>
          <button onClick={next}>Next</button>
          <div className="index">{index + 1} of {data.length} questions</div>
        </>
      )}
    </div>
  );
};
