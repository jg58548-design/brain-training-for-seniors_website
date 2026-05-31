// InputQuestion.js
import {useState} from 'react';

const InputQuestion = (props) => {
  const [value, setValue] = useState('');
  
  return (
    <div>
      <label>{props.label}</label>
      <input 
        type="text"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          props.setAnswers(props.index, e.target.value);
        }}
      />
      <span>{props.unit}</span>
    </div>
  );
}

export default InputQuestion;
