console.log("Welcome to flatdango!");

// List of available movie titles
const movieTitles = ["The Giant Gila Monster", "Manos: The Hands Of Fate", "Time Chasers"];

// OUTER FUNCTION: looks up movie details based on title
function getMovieDetails(movieTitle) {
  const movie = {
    title: movieTitle
  };

  // Populate movie details based on which title was passed in
  if (movie.title === "The Giant Gila Monster") {
    movie.runtime = "108 minutes";
    movie.showtime = "04:00PM";
    movie.description = "A giant lizard terrorizes a rural Texas community and a heroic teenager attempts to destroy the creature.";
  }
  else if (movie.title === "Manos: The Hands Of Fate") {
    movie.runtime = "118 minutes";
    movie.showtime = "06:45PM";
    movie.description = "A family gets lost on the road and stumbles upon a hidden, underground, devil-worshiping cult led by the fearsome Master and his servant Torgo.";
  }
  else if (movie.title === "Time Chasers") {
    movie.runtime = "93 minutes";
    movie.showtime = "09:30PM";
    movie.description = "An inventor comes up with a time machine, but must prevent its abuse at the hands of an evil C.E.O.";
  }

  // INNER NESTED FUNCTION: formats the message using outer function's `movie` object
  function getMovieMessage() {
    return `${movie.title} is ${movie.runtime} long and starts at ${movie.showtime}. Here is the movie description: ${movie.description}`;
  }

  // Call inner function and return its output
  return getMovieMessage();
}

// TEST
const movieMessage = getMovieDetails(movieTitles[0]);
console.log(movieMessage);