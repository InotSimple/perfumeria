import { Banner } from "../home/Banner"
import { Categorias } from "../home/Categorias"
import { Destacados } from "../home/Destacados"
import { Nosotros } from "../home/Nosotros"
import { Envios } from "../home/Envios"

export const Home = () => {
  return (
    <>
      <Banner />
      <Categorias />
      <Destacados />
      <Nosotros />
      <Envios />
    </>
  )
}
