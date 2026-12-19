interface ErrorConsultaProps {
    mensaje: string
    onReintentar: () => void
}

export const ErrorConsulta = ({ mensaje, onReintentar }: ErrorConsultaProps) => {
    return (
        <div className="border border-danger/40 bg-danger/5 p-5 text-danger">
            <p className="font-semibold">Ocurrió un error</p>
            <p className="text-sm">{mensaje}</p>
            <button onClick={onReintentar} className="btn mt-3 border-danger px-5! py-2! text-danger hover:bg-danger!">
                Reintentar
            </button>
        </div>
    )
}

export const Cargando = () => <p className="text-muted">Cargando...</p>
