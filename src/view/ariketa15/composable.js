const URL = 'https://jsonplaceholder.typicode.com/users'

export async function obtenerUsuarios() {
  const respuesta = await fetch(URL)

  if (!respuesta.ok) {
    throw new Error(`Error: ${respuesta.status}`)
  }
  return respuesta.json()
}
