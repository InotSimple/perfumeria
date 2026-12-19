export const CONFIG = {
    API_URL: import.meta.env.VITE_API_BASE_URL,
    ENV: import.meta.env.VITE_ENVIRONMENT,

    ENDPOINTS: {
        ENVIOS: '/envios',
        OFICINAS: '/oficinas',
        PROVEEDORES: '/proveedores',
        EMPLEADOS: '/empleados',
        CATEGORIAS: '/categorias',
        PRODUCTOS: '/productos',
    }
} as const
