import { useEffect, useState } from 'react'
import './App.css'

interface Paciente {
  Id_p: number
  nombre: string
  apellido: string
  edad: string
  genero: string
  telefono: string
  correo_electronico: string
  direccion: string
  tipo_sangre: string
  contacto_emergencia: string
}

function App() {
  const [pacientes, setPacientes] = useState<Paciente[]>([])
  const [aggPaciente, setAggPaciente] = useState<Paciente>({
    Id_p: 0,
    nombre: "",
    apellido: "",
    edad: "",
    genero: "",
    telefono: "",
    correo_electronico: "",
    direccion: "",
    tipo_sangre: "",
    contacto_emergencia: ""
  })
  const [ventana, setVentana] = useState("menu")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setAggPaciente({
      ...aggPaciente,
      [id]: value
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Exclude Id_p from the payload so the backend treats it as a new entry
    const { Id_p, ...nuevoPaciente } = aggPaciente

    try {
      const response = await fetch("http://localhost:8080/pacientes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevoPaciente)
      })

      if (response.ok) {
        const data = await response.json()
        setPacientes([...pacientes, data])
        setAggPaciente({
          Id_p: 0,
          nombre: "",
          apellido: "",
          edad: "",
          genero: "",
          telefono: "",
          correo_electronico: "",
          direccion: "",
          tipo_sangre: "",
          contacto_emergencia: ""
        })
        setVentana("ver") // View list after adding
      } else {
        console.error("Error adding paciente:", response.statusText)
        alert("Error al agregar paciente")
      }
    } catch (error) {
      console.error("Fetch error:", error)
      alert("Error de conexión al agregar paciente")
    }
  }

  const fetchAllPacientes = async () => {
    const response = await fetch("http://localhost:8080/pacientes")
    const data = await response.json()
    setPacientes(data)
  }

  const deletePaciente = async (id: number) => {
    await fetch(`http://localhost:8080/pacientes/${id}`, {
      method: "DELETE"
    })
    setPacientes(pacientes.filter(paciente => paciente.Id_p !== id))
  }

  const updatePaciente = async (id: number, updatedPaciente: Paciente) => {
    await fetch(`http://localhost:8080/pacientes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedPaciente)
    })
    // Rename map argument to 'p' to avoid conflict
    setPacientes(pacientes.map(p => p.Id_p === id ? updatedPaciente : p))
  }

  const handleUpdateSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Use the ID and data from the state
    await updatePaciente(aggPaciente.Id_p, aggPaciente);
    setVentana("ver"); // Return to the list view
    // Optional: Reset form
    setAggPaciente({
      Id_p: 0, nombre: "", apellido: "", edad: "", genero: "",
      telefono: "", correo_electronico: "", direccion: "", tipo_sangre: "", contacto_emergencia: ""
    });
  }

  useEffect(() => {
    fetchAllPacientes()
  }, [])

  const handleDelete = async (id: number) => {
    await deletePaciente(id)
    setVentana("ver")
  }

  const handleEdit = (paciente: Paciente) => {
    setAggPaciente(paciente)
    setVentana("editar")
  }


  return (
    <>
      <div className='pagina'>
        <div className='menu'>
          <button onClick={() => setVentana("menu")}>Menu</button>
          <button onClick={() => setVentana("ver")}>Ver Pacientes</button>
          <button onClick={() => setVentana("agregar")}>Agregar Pacientes</button>
        </div>
        <div className='contenido'>

          {ventana === "agregar" &&
            <>
              <h1>Agregar Pacientes</h1>
              <form onSubmit={handleSubmit}>
                <label htmlFor="nombre">Nombre</label>
                <input type="text" id="nombre" value={aggPaciente.nombre} onChange={handleInputChange} />
                <label htmlFor="apellido">Apellido</label>
                <input type="text" id="apellido" value={aggPaciente.apellido} onChange={handleInputChange} />
                <label htmlFor="edad">Edad</label>
                <input type="text" id="edad" value={aggPaciente.edad} onChange={handleInputChange} />
                <label htmlFor="genero">Genero</label>
                <input type="text" id="genero" value={aggPaciente.genero} onChange={handleInputChange} />
                <label htmlFor="telefono">Telefono</label>
                <input type="text" id="telefono" value={aggPaciente.telefono} onChange={handleInputChange} />
                <label htmlFor="correo_electronico">Email</label>
                <input type="email" id="correo_electronico" value={aggPaciente.correo_electronico} onChange={handleInputChange} />
                <label htmlFor="direccion">Direccion</label>
                <input type="text" id="direccion" value={aggPaciente.direccion} onChange={handleInputChange} />
                <label htmlFor="tipo_sangre">Tipo de Sangre</label>
                <input type="text" id="tipo_sangre" value={aggPaciente.tipo_sangre} onChange={handleInputChange} />
                <label htmlFor="contacto_emergencia">Contacto de Emergencia</label>
                <input type="text" id="contacto_emergencia" value={aggPaciente.contacto_emergencia} onChange={handleInputChange} />
                <button type="submit">Agregar</button>
              </form>
            </>
          }
          {ventana === "editar" &&
            <>
              <h1>Editar Pacientes</h1>
              <form onSubmit={handleUpdateSubmit}>
                <label htmlFor="nombre">Nombre</label>
                <input type="text" id="nombre" value={aggPaciente.nombre} onChange={handleInputChange} />
                <label htmlFor="apellido">Apellido</label>
                <input type="text" id="apellido" value={aggPaciente.apellido} onChange={handleInputChange} />
                <label htmlFor="edad">Edad</label>
                <input type="text" id="edad" value={aggPaciente.edad} onChange={handleInputChange} />
                <label htmlFor="genero">Genero</label>
                <input type="text" id="genero" value={aggPaciente.genero} onChange={handleInputChange} />
                <label htmlFor="telefono">Telefono</label>
                <input type="text" id="telefono" value={aggPaciente.telefono} onChange={handleInputChange} />
                <label htmlFor="correo_electronico">Email</label>
                <input type="email" id="correo_electronico" value={aggPaciente.correo_electronico} onChange={handleInputChange} />
                <label htmlFor="direccion">Direccion</label>
                <input type="text" id="direccion" value={aggPaciente.direccion} onChange={handleInputChange} />
                <label htmlFor="tipo_sangre">Tipo de Sangre</label>
                <input type="text" id="tipo_sangre" value={aggPaciente.tipo_sangre} onChange={handleInputChange} />
                <label htmlFor="contacto_emergencia">Contacto de Emergencia</label>
                <input type="text" id="contacto_emergencia" value={aggPaciente.contacto_emergencia} onChange={handleInputChange} />
                <button type="submit">Actualizar</button>
              </form>
            </>
          }
          {ventana === "menu" &&
            <>
              <h1>Bienvenido al sistema de gestión de pacientes</h1>
              <p>Seleccione una opción del menú</p>
            </>
          }
          {ventana === "ver" &&
            <>
              <h1>Ver Pacientes</h1>
              <table>
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Apellido</th>
                    <th>Edad</th>
                    <th>Genero</th>
                    <th>Telefono</th>
                    <th>Email</th>
                    <th>Direccion</th>
                    <th>Tipo de Sangre</th>
                    <th>Contacto de Emergencia</th>
                  </tr>
                </thead>
                <tbody>
                  {pacientes.map(paciente => (
                    <tr key={paciente.Id_p}>
                      <td>{paciente.nombre}</td>
                      <td>{paciente.apellido}</td>
                      <td>{paciente.edad}</td>
                      <td>{paciente.genero}</td>
                      <td>{paciente.telefono}</td>
                      <td>{paciente.correo_electronico}</td>
                      <td>{paciente.direccion}</td>
                      <td>{paciente.tipo_sangre}</td>
                      <td>{paciente.contacto_emergencia}</td>
                      <td>
                        <button onClick={() => handleEdit(paciente)}>Editar</button>
                        <button onClick={() => handleDelete(paciente.Id_p)}>Eliminar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          }
        </div>
      </div>
    </>
  )
}

export default App
