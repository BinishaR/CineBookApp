
// import React from "react";
// import MovieCard from "./MovieCard";

// const HomeMovies = ({ movies }) => {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//       {movies.map(movie => (
//         <MovieCard key={movie.id} movie={movie} />
//       ))}
//     </div>
//   );
// };

// export default HomeMovies;
import React from "react";
import Slider from "react-slick";
import MovieCard from "./MovieCard";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HomeMovies = ({ movies }) => {
  const sliderSettings = {
    dots: true,
    infinite: movies.length > 4,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <Slider {...sliderSettings}>
      {movies.map((movie) => (
        <div key={movie.id} className="p-2">
          <MovieCard movie={movie} />
        </div>
      ))}
    </Slider>
  );
};

export default HomeMovies;
