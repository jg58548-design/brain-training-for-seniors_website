// BikeWorksheetPage.js
import React, {useState} from 'react';
import OXQuestion from './OXQuestion';
import InputQuestion from './InputQuestion';

const BikeWorksheetPage = () => {
  const [oxAnswers, setOXAnswers] = useState([null, null, null, null, null]);
  const [calculationAnswers, setCalculationAnswers] = useState(['', '', '']);
  
  const safetyRules = [
    "소리종을 사용합니다.",
    "자전거를 타며 음악을 듣거나 전화통화를 합니다.",
    "보행자에게는 항상 양보하세요.",
    "도로가 혼잡할 때는 속도를 내서 빨리 갑니다.",
    "어두운 상황에서는 항상 전조등과 적색 후미등을 켭니다."
  ];
  
  const handleOXChange = (index, value) => {
    const newAnswers = [...oxAnswers];
    newAnswers[index] = value;
    setOXAnswers(newAnswers);
  };
  
  const handleCalculationChange = (index, value) => {
    const newAnswers = [...calculationAnswers];
    newAnswers[index] = value;
    setCalculationAnswers(newAnswers);
  };
  
  return (
    <div>
      <h3>A 단계 1권 - 7회</h3>
      
      <div>
        <p>1. 안전운행 수칙을 보며 맞으면 O, 틀리면 X를 적어보세요.</p>
        {safetyRules.map((rule, index) => (
          <OXQuestion 
            key={index}
            text={rule}
            index={index}
            setAnswers={handleOXChange}
          />
        ))}
      </div>
      
      <div>
        <p>2. 경숙 씨는 아라한강공원에서 출발하여 광나루 한강공원에 도착하였습니다. 소요된 시간과 자전거를 탄 거리를 적어보세요.</p>
        <InputQuestion 
          label="소요시간"
          unit="분"
          index={0}
          setAnswers={handleCalculationChange}
        />
        <InputQuestion 
          label="거리"
          unit="km"
          index={0}
          setAnswers={handleCalculationChange}
        />
      </div>
      
      <div>
        <p>3. 기욱 씨는 오후 3시 30분에 아라한강공원에서 출발하여 팔당대교까지 왔습니다. 수 후 자신의 동네인 잠원 한강공원으로 돌아갔습니다. 기욱 씨가 잠원 한강공원에 도착한 시간과 총 거리를 적어보세요.</p>
        <InputQuestion 
          label="도착시간"
          unit="시 분"
          index={1}
          setAnswers={handleCalculationChange}
        />
        <InputQuestion 
          label="거리"
          unit="km"
          index={1}
          setAnswers={handleCalculationChange}
        />
      </div>
      
      <div>
        <p>4. 자전거 운동 시 30분당 300칼로리가 소모됩니다. 길희씨는 강서 한강공원에서 출발하여 광나루 한강공원에 도착했을 때 소모되는 칼로리량은 얼마인가요?</p>
        <InputQuestion 
          label="칼로리 소모량"
          unit=""
          index={2}
          setAnswers={handleCalculationChange}
        />
      </div>
    </div>
  );
}

export default BikeWorksheetPage;
