import React from "react";
function EmployeeCard(props) {
  return (
    <div>
      <img src={props.img} alt="Employee" />
      <h2>Name: {props.name}</h2>
      <p>Department: {props.department}</p>
      <p>Salary: {props.salary}</p>
      <p>Experience: {props.experience}</p>
    </div>
  );
}
export default EmployeeCard;