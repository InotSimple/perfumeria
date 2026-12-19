import slide1 from "../assets/banner/slide1.png"

export const Banner = () => {
  return (
    <figure className="w-full m-0">
        <div className="w-full h-64 md:h-144 overflow-hidden relative">
            <img src={slide1} alt="Banner" className="w-full h-full object-cover" />
        </div>
    </figure>
  )
}
