# Pokedex React 19

Una aplicación interactiva que demuestra las nuevas características de React 19: el hook `use` y `useTransition`.

## 🌐 Demo en vivo

[![Netlify Status](https://api.netlify.com/api/v1/badges/45bf52-frabjous-blancmange/deploy-status)](https://frabjous-blancmange-45bf52.netlify.app/)

**👉 [Ver demo en vivo](https://frabjous-blancmange-45bf52.netlify.app/)**

## 🚀 Características

Este proyecto muestra de forma práctica dos de las características más importantes de React 19:

- **Hook `use`**: Permite leer promesas directamente en componentes sin necesidad de `useState` + `useEffect`
- **`useTransition`**: Mantiene la interfaz responsiva durante actualizaciones pesadas

## 🎯 Demo

La aplicación incluye dos rutas para comparar el comportamiento:

- **`/`** - Con `useTransition`: Los botones permanecen responsivos mientras carga datos
- **`/sin-transition`** - Sin `useTransition`: Experiencia tradicional de React

## 📦 Instalación

```bash
npm install
```

## 🏃 Ejecución

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## 🏗️ Estructura del Proyecto

```
src/
├── api/
│   └── pokemon.js              # API de PokeAPI
├── components/
│   └── PokemonCard.jsx         # Componente de tarjeta Pokemon
├── App.jsx                     # Configuración de rutas
├── PokemonWithTransition.jsx   # Ejemplo con useTransition
└── PokemonWithoutTransition.jsx # Ejemplo sin useTransition
```

## 💡 ¿Cómo funciona?

### Hook `use`

En lugar de este patrón tradicional:

```javascript
const [data, setData] = useState(null)
useEffect(() => {
  fetchData().then(setData)
}, [])
if (!data) return <p>Cargando...</p>
```

Ahora simplemente:

```javascript
const data = use(dataPromise)
```

### `useTransition`

Marca actualizaciones como "no urgentes" para evitar bloquear la UI:

```javascript
const [isPending, startTransition] = useTransition()

const handleUpdate = () => {
  startTransition(() => {
    // Actualización pesada que no bloqueará la UI
    setData(heavyOperation())
  })
}
```

## 🧪 Prueba la diferencia

1. Navega a la ruta **Con useTransition**
2. Haz clic rápido en "Siguiente" varias veces
3. Observa cómo los botones responden inmediatamente

4. Navega a la ruta **Sin useTransition**
5. Repite el mismo proceso
6. Notarás que la experiencia es menos fluida

## 🛠️ Tecnologías

- React 19.2.0
- React Router DOM 7
- Vite
- PokeAPI

## 📚 Recursos

- [Documentación de React 19](https://react.dev)
- [Hook use](https://react.dev/reference/react/use)
- [useTransition](https://react.dev/reference/react/useTransition)
- [PokeAPI](https://pokeapi.co)

## 👨‍💻 Autor

**Christian de Diego**

---

Creado con fines educativos para demostrar las nuevas características de React 19.
