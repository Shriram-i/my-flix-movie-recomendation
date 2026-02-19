export default function MovieCard({ title, year, poster }) {
  const isValidPoster = poster && poster !== "N/A";

  return (
    <article className="group bg-neutral-900/60 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 hover:shadow-movie-hover transition-all duration-300 cursor-pointer border border-neutral-800/70">
      <div className="aspect-[2/3] w-full bg-neutral-800 flex items-center justify-center overflow-hidden">
        {isValidPoster ? (
          <img
            src={poster}
            alt={title}
            className="h-full w-full object-cover group-hover:brightness-110 group-hover:contrast-110 transition-all duration-300"
          />
        ) : (
          <div className="text-neutral-500 text-sm px-4 text-center">
            No Poster Available
          </div>
        )}
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="text-white font-semibold text-sm sm:text-base line-clamp-2 mb-1">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-neutral-400">{year}</p>
      </div>
    </article>
  );
}

