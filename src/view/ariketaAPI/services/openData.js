const URL = 'https://api.euskadi.eus/culture/events/v1.0/events'

export async function getEvents() {
  const respuesta = await fetch(URL)

  if (!respuesta.ok) {
    throw new Error(`Error: ${respuesta.status}`)
  }
  return respuesta.json()
}

export async function getEventsInfo(id) {
  const respuesta = await fetch(URL + '/' + id)

  if (!respuesta.ok) {
    throw new Error(`Error: ${respuesta.status}`)
  }
  return respuesta.json()
}
