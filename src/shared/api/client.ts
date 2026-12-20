import { config } from '@/shared/config'

export async function tmdb<T>(
    path: string,
    params: Record<string, string> = {},
): Promise<T> {
    const search = new URLSearchParams({ language: 'ru-Ru', ...params })

    const res = await fetch(`${config.tmdbUrl}${path}?${search}`, {
        headers: { Autorization: `Bearer ${config.tmdbToken}`},
    })

    if (!res.ok) {
        throw new Error(`Ошибка TMDB: ${res.status}`)
    }

    return res.json()
}

