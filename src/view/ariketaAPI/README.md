# API ariketa

## Nabigazioa (Navbar)

Navbar bat eduki behar du: **`Inicio` | `Eventos`**

## Rutak

| Ruta | Komponentea | Deskribapena |
| :--- | :--- | :--- |
| `/` | `Inicio` | *"Welcome to app"* esaten duen hasierako bista |
| `/eventos` | `eventsView` | Ekitaldien zerrenda erakusten du |
| `/eventos/:id` | `eventInfoView` | Ekitaldi zehatz baten informazioa erakusten du |

## Zerbitzua: `openeuskadi`

Erabili beharreko APIa: [Open Data Euskadi - Culture Events](https://opendata.euskadi.eus/api-culture/?api=culture_events#/events/findEvents)

Zerbitzuak eduki behar dituen funtzioak:

- **`getEvents()`**: Hurrengo URLa erabiliko du:
  `https://api.euskadi.eus/culture/events/v1.0/events`
- **`getEventInfo(id)`**: Hurrengo URLa erabiliko du:
  `https://api.euskadi.eus/culture/events/v1.0/events/{id}`

## Komponenteak

### `eventsView`
- `onMounted`-en `getEvents` funtzioari deitzen dio.
- Taula batean hurrengo datuak erakusten ditu:
  - **`ID`**: `/eventos/:id` rutara doan esteka izan behar da
  - **`NameEu`**
  - **`startDate`**
  - **`endDate`**

### `eventInfoView`
- **"Atzera"** botoi bat du, sakatzerakoan `/eventos` rutara bueltatzeko.
- URL-ko `id`-a hartzen du, `getEventInfo(id)` funtzioari deitzen dio datu guztiak lortzeko, eta bistan erakusten ditu.


