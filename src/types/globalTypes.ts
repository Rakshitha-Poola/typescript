export interface DateTypes{
    maximum: string,
    minimum: string
}

export interface ResultsTypes{
            adult: boolean,
            backdrop_path: string,
            genre_ids: number[],
            id: number,
            original_language: string,
            original_title: string,
            overview:string ,
            popularity: number,
            poster_path: string,
            release_date: string,
            title: string,
            video: boolean,
            vote_average: number,
            vote_count: number
        }



export interface NowPlayingType{
    dates: DateTypes,
    page: number,
    results:ResultsTypes[],
    total_pages: number,
    total_results: number
}

export type PopularMoviesType =  Omit<NowPlayingType, "dates"> 

export interface TvShowsResultType{
            adult: boolean,
            backdrop_path: string,
            genre_ids: number[],
            id: number,
            origin_country: string[],
            original_language: string,
            original_name:string,
            overview:string,
            popularity: number,
            poster_path: string,
            first_air_date:string,
            name: string,
            vote_average: number,
            vote_count: number
        
}

export interface TvShowsType {
    page: number,
    results:TvShowsResultType[] ,
    total_pages: number,
    total_results: number
} 

