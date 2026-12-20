import { tmdb } from '@/shared/api/client'
import type { MoviesResponse } from '../types'


export const getPopularMovies = () => tmdb<MoviesResponse>('/movie/popular')