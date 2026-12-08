import { useState } from "react";
import Inputs from "./Inputs";
import PersonsList from "./PersonsList";


export default function MyDemo(props) {
  const [persons, setPersons] = useState(['avi', 'ben']);

  const getName = (name) => {
    let newPersons = [...persons, name];
    console.log(newPersons);
    setPersons(newPersons);
  }

  const deletePer = (name) => {
    let newP = persons.filter(per => per !== name);
    console.log(newP);
    setPersons(newP);
  }

  const updatePer = (name) => {
    let newPersons = [...persons];
    let newInd = newPersons.findIndex(per => per === name);
    newPersons[newInd] += ":)";
    setPersons(newPersons);
  }

  const deletePer2 = (e) => {
    let name = e.target.dataset.username;

    let newP = persons.filter(per => per !== name);
    console.log(newP);
    setPersons(newP);
  }

  return (
    <div style={{
      border: 'solid black 2px',
      margin: 10, padding: 10,
      display: 'flex'
    }}>
      <h3>My Demo</h3>
      <Inputs sendName={getName} />
      <PersonsList
        persons={persons}
        deletePer={deletePer}
        deletePer2={deletePer2}
        updatePer={updatePer} />
    </div>
  )
}
