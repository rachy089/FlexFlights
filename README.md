# FlexFlights Explorador

Buscador de rutas de avión flexibles. Muestra precios y enlaces; la compra se hace en la web de cada vendedor.

| Versión | Buscadores |
|---|---|
| GitHub Pages: https://rachy089.github.io/FlexFlights/ | Kiwi.com, lastminute.com y Skiplagged |
| Claude: https://claude.ai/artifact/NyNn8G4jLjVnx8ywLsnz8p (privada) | Los tres anteriores, más Trabber, SlickTrip, eDreams y Trip.com, y la IA opcional |

Los archivos son los mismos salvo `config.js`, que indica dónde se abre la app. En GitHub las alertas se guardan solo en ese navegador.

## Publicar en GitHub Pages

1. En el repositorio: Settings > Pages > Source: "Deploy from a branch" > rama `main`, carpeta `/ (root)` > Save.
2. A los pocos minutos, abre https://rachy089.github.io/FlexFlights/ y pulsa "Probar los buscadores".
3. Si salen precios en los tres, no hace falta nada más. Si alguno dice "Hace falta el puente", sigue abajo.

## El puente (gratis)

El navegador puede bloquear las consultas de una web a otra. El puente es un programa pequeño en Cloudflare Workers que las reenvía.

1. Crea una cuenta gratuita en https://dash.cloudflare.com
2. Workers y Pages > Crear > Worker. Ponle de nombre `flexflights` y despliégalo.
3. "Editar código": borra lo que haya, pega `puente/worker.js` y despliega otra vez.
4. Copia su dirección (acaba en `.workers.dev`) y ponla en `config.js`:
   `window.FF_PUENTE = "https://flexflights.tu-usuario.workers.dev";`

El puente solo atiende a `https://rachy089.github.io`, solo deja buscar y no usa claves. Si la web cambia de dirección, hay que cambiar la línea `WEB` de `worker.js`.

## Límites

Kiwi.com, lastminute.com y Skiplagged ofrecen esos servidores para asistentes de IA. Son gratuitos y abiertos, pero pueden limitarlos o cambiarlos sin avisar.

## Archivos

- `index.html`, `style.css`: página y estilos
- `config.js`: dirección del puente
- `lib.js`: aeropuertos, fechas, enlaces, buscadores y alertas
- `app.jsx`: interfaz en React (la que se edita); `app.js` es su versión compilada
- `world.json`: mapa
- `puente/worker.js`: código del puente

Compilar: `npx esbuild app.jsx --loader:.jsx=jsx --jsx=transform --charset=utf8 --outfile=app.js`
