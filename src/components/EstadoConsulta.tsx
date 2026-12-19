interface ErrorConsultaProps {
    mensaje: string
    onReintentar: () => void
}

export const ErrorConsulta = ({ mensaje, onReintentar }: ErrorConsultaProps) => {
    return (
        <div className="rounded-2xl bg-red-50 p-5 text-red-700">
            <p className="font-semibold">Ocurrió un error</p>
            <p className="text-sm">{mensaje}</p>
            <button
                onClick={onReintentar}
                className="mt-3 cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm text-white">
                Reintentar
            </button>
        </div>
    )
}

export const Cargando = () => <p className="text-muted">Cargando...</p>
