import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faStar } from "@fortawesome/free-solid-svg-icons"

export const Estrellas = ({ valor }: { valor: number }) => {
    return (
        <div className="flex justify-center gap-1 text-xs" aria-label={`Valoración ${valor} de 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className={i < Math.round(valor) ? "text-accent" : "text-gray-300"} />
            ))}
        </div>
    )
}
