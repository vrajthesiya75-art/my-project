import React from 'react';
// import Applicationform from './pages/Applicationform';  // ← Use ./ not ../
import StepsNavigator from "./components/layout/StepsNavigator";
// import PersonalDetails  from './pages/PersonalDetails';
// import EmploymentHistory from './pages/EmploymentHistory';
function App() {
  return (
    <div>
      {/* <Applicationform /> */}
      <StepsNavigator/>
      {/* <PersonalDetails/> */}
      {/* <EmploymentHistory/> */}
    </div>
  );
}

export default App;  // ← THIS LINE IS MISSING OR WRONG IN YOUR FILE