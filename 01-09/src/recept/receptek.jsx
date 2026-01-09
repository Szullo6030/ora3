import receptek from "./receptek2"

function Receptek() {
  return (
    <div>
      <h2>Receptek</h2>

      {receptek.map(recept => (
        <div key={recept.id}>
          <h3>{recept.nev}</h3>
          <p>{recept.leiras}</p>
        </div>
      ))}
    </div>
  )
}

export default Receptek