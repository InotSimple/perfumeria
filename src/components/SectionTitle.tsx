import Heading from "./Headings"

interface SectionTitleProps {
    etiqueta: string
    titulo: string
    className?: string
}

export const SectionTitle = ({ etiqueta, titulo, className = "" }: SectionTitleProps) => {
    return (
        <div className={`text-center ${className}`}>
            <p className="mb-0 font-script text-5xl leading-none text-accent md:text-6xl">{etiqueta}</p>
            <Heading level={2} className="mb-0!">{titulo}</Heading>
        </div>
    )
}
