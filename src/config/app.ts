type AppConfigType = {
    name: string,
}

export const appConfig: AppConfigType = {
    name: import.meta.env.VITE_APP_NAME ?? "Rubrik Design System",
}

export const baseUrl = import.meta.env.VITE_BASE_URL ?? ""
