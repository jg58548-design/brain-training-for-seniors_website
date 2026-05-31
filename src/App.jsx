import React from 'react';
import './App.css';
import BikeWorksheetPage from './components/BikeWorksheetPage';
// 또는 첫 번째 자전거 문제를 실행하려면:
// import BikeProblem from './components/BikeProblem';

function App() {
  return (
    <div className="App">
      <BikeWorksheetPage />
      {/* 또는 <BikeProblem /> */}
    </div>
  );
}

export default App;