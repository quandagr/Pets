import { useState, useEffect } from 'react'
import './App.css'
import supabase from './supabaseClient'


function App() {

  const [Pets, setPets] = useState([])
 const getPets = async () => {
  const { data, error } = await supabase.from('Pets').select()
  if (error) {
    console.error('Error fetching pets:', error)
  } else {
    setPets(data)
  }
}
useEffect(() => {
  getPets()
}, [])
  return (
    <div className="container mt-4 ">
      <h1 className="text-center fw-bold">Pets</h1>
      <div className="row">
        {Pets.map((pet) => { 
          const {Name, Breed, img_url} = pet;
          return (
          <div key={pet.id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{Name}</h5>
                <p className="card-text">{Breed}</p>
                <img src={img_url} alt={Name} className="img-fluid" />
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  )
}

export default App
