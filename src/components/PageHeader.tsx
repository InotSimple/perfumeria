import Heading from "./Headings"

interface PageHeaderProps {
    titulo: string
    etiqueta: string
    subtitulo: string
}

export const PageHeader = ({ titulo, etiqueta, subtitulo }: PageHeaderProps) => {
    return (
        <header className="py-12 bg-surface-subtle">
            <div className="max-w-7xl mx-auto px-3">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">{etiqueta}</p>
                <Heading level={1}>{titulo}</Heading>
                <p className="max-w-2xl text-muted">{subtitulo}</p>
            </div>
        </header>
    )
}
