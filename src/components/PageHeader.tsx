import Heading from "./Headings"

interface PageHeaderProps {
    titulo: string
    etiqueta: string
    subtitulo: string
}

export const PageHeader = ({ titulo, etiqueta, subtitulo }: PageHeaderProps) => {
    return (
        <header className="bg-surface-subtle py-16 text-center">
            <div className="contenedor">
                {etiqueta && <p className="mb-0 font-script text-5xl leading-none text-accent md:text-6xl">{etiqueta}</p>}
                <Heading level={1} className="mb-4! text-4xl! uppercase md:text-5xl!">{titulo}</Heading>
                <p className="mx-auto max-w-2xl text-muted">{subtitulo}</p>
            </div>
        </header>
    )
}
