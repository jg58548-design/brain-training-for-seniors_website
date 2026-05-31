// OXQuestion.js
import {useState} from 'react';

const OXQuestion = (props) => {
  const [selected, setSelected] = useState(null);
  
  return (
    <div>
      <span>{props.text}</span>
      <div>
        <button onClick={() => {
          setSelected('O');
          props.setAnswers(props.index, 'O');
        }}>O</button>
        <button onClick={() => {
          setSelected('X');
          props.setAnswers(props.index, 'X');
        }}>X</button>
      </div>
    </div>
  );
}

export default OXQuestion;