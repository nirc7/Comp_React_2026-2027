

export default function PersonsList(props) {

  let personsStr = props.persons.map((per, ind) =>
    <div key={ind} >- {per}
      <span style={{ color: 'red', cursor: 'crosshair' }}
        onClick={() => props.deletePer(per)} >X</span>
      <span style={{ color: 'blue', cursor: 'crosshair' }}
        onClick={() => props.updatePer(per)} >U</span>
      <span style={{ color: 'orange', cursor: 'crosshair' }}
        onClick={props.deletePer2}
        data-username={per} >X</span>
    </div>);

  return (
    <div style={{
      border: 'solid purple 2px',
      margin: 10, padding: 10
    }}>
      <h3>PL:</h3>
      {personsStr}
    </div>
  )
}
