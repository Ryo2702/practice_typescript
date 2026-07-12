//Activity
// Create an array of movie titles (string[]) and a parallel array of ratings (number[]). Write a function that loops through both arrays and logs each title with its rating.

//Arrays

const MovieTitles: string[] = 
    ["Inception", "The Matrix", "Interstellar", "The Dark Knight"];

const MovieRatings: number[] = [8.8, 8.7, 8.6, 9.0];

function logMovieRatings(title: string[], rating: number[]): void 
{
    if (title.length !== rating.length) {
        console.warn("some array may mismatched");
    }    

    for (let i = 0; i < title.length; i++) {
        console.log(`${title[i]}: ${rating[i]}`);
    }
}

logMovieRatings(MovieTitles, MovieRatings);
