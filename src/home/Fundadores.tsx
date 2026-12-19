import Heading from "../components/Headings"
import fundador1 from "../assets/fundadores/elon_musk.jpg"
import fundador2 from "../assets/fundadores/sam_altman.jpg"
import fundador3 from "../assets/fundadores/jensen_huang.jpg"


export const Fundadores = () => {
  return (
      <section className='py-20 bg-surface'>
        <div className="max-w-7xl mx-auto px-3 py-20">
          <Heading level={2} className="text-muted">
            Fundadores
          </Heading>

          <div className="grid md:grid-cols-3 gap-8">
            <article>
              <figure className="mb-2">
                <img src={fundador1} alt="Elon Musk" />
              </figure>
              <Heading level={3}>Elon Musk</Heading>
              <p>Impulsa la ingeniería aeroespacial y automotriz global mediante cohetes reutilizables de SpaceX y vehículos eléctricos de Tesla.</p>
              <p>Su constante desafío técnico redefine la movilidad terrestre, la conectividad satelital y el futuro de las misiones interplanetarias comerciales tripuladas.</p>
            </article>
            <article>
              <figure className="mb-2">
                <img src={fundador2} alt="Sam Altman" />
              </figure>
              <Heading level={3}>Sam Altman</Heading>
              <p>Co-fundador y ex-CEO de OpenAI, líder en investigación sobre inteligencia artificial general.</p>
              <p>Su trabajo se centra en desarrollar sistemas de IA seguros y beneficiosos para la sociedad, promoviendo la investigación y el desarrollo ético de la tecnología.</p>
            </article>
            <article>
              <figure className="mb-2">
                <img src={fundador3} alt="Jensen Huang" />
              </figure>
              <Heading level={3}>Jensen Huang</Heading>
              <p>Transformó la industria del hardware gráfico en la base esencial del procesamiento masivo y la computación científica actual.</p>
              <p>Desde Nvidia impulsa arquitecturas avanzadas de microchips que aceleran redes neuronales profundas, supercómputo global y nuevos centros de datos inteligentes.</p>
            </article>
          </div>
        </div>
      </section>
  )
}
