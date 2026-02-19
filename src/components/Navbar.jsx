import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  let currentUserEmail = "";
  if (typeof window !== "undefined") {
    try {
      currentUserEmail = localStorage.getItem("currentUserEmail") || "";
    } catch {
      currentUserEmail = "";
    }
  }

  const handleLogout = () => {
    try {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("currentUserEmail");
    } catch {
      // ignore storage errors
    }
    navigate("/");
  };

  return (
    <nav className="w-full bg-gradient-to-b from-black/90 via-black/80 to-transparent fixed top-0 left-0 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <div
          className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white cursor-pointer select-none"
          onClick={() => navigate("/home")}
        >
          <span className="text-netflixRed">My</span>Flix
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          {currentUserEmail && (
            <span className="hidden sm:inline text-sm text-neutral-300 truncate max-w-[200px]">
              {currentUserEmail}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="text-sm sm:text-base font-semibold text-white border border-netflixRed px-4 py-1.5 rounded-md hover:bg-netflixRed hover:text-white transition-colors duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

