import React from "react";
import EmployeeCard from "./Components/EmployeeCard";

function App() {
  return (
    <div className="App">
      <h1>Assignment 1 : Employee Card</h1>
      {/* <p>Props & Comps</p> */}

      <EmployeeCard
        img="https://img.magnific.com/free-photo/young-handsome-man-wearing-casual-tshirt-blue-background-happy-face-smiling-with-crossed-arms-looking-camera-positive-person_839833-12963.jpg?semt=ais_hybrid&w=740&q=80"
        name="Rafi"
        department=""
        salary="25000"
        experience="1 year"
      />

      <EmployeeCard
        img="https://img.magnific.com/free-photo/young-handsome-man-wearing-casual-tshirt-blue-background-happy-face-smiling-with-crossed-arms-looking-camera-positive-person_839833-12963.jpg?semt=ais_hybrid&w=740&q=80"
        name="Sameer"
        department="HR"
        salary="50000"
        experience="3 years"
      />

      <EmployeeCard
        img="https://img.magnific.com/free-photo/young-handsome-man-wearing-casual-tshirt-blue-background-happy-face-smiling-with-crossed-arms-looking-camera-positive-person_839833-12963.jpg?semt=ais_hybrid&w=740&q=80"
        name="Saida"
        department="Finance"
        salary="75000"
        experience="4 years"
      />

          <EmployeeCard
        img="https://img.magnific.com/free-photo/young-handsome-man-wearing-casual-tshirt-blue-background-happy-face-smiling-with-crossed-arms-looking-camera-positive-person_839833-12963.jpg?semt=ais_hybrid&w=740&q=80"
        name="Naveen"
        department="Marketing"
        salary="75000"
        experience="4 years"
      />

    </div>
  );
}

export default App;