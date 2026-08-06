import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-4 text-center">
      <h1 className="text-7xl font-bold text-[var(--primary)]">
        404
      </h1>

      <h2 className="mt-4 text-3xl font-semibold text-white">
        Page Not Found
      </h2>

      <p className="mt-3 text-[var(--text-secondary)]">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/login"
        className="mt-8 rounded-xl bg-[var(--primary)] px-6 py-3 text-white transition hover:opacity-90"
      >
        Go to Login
      </Link>
    </div>
  );
};

export default NotFoundPage;