import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-muted/30 py-12 text-sm text-muted-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="font-heading font-semibold text-foreground">ACCA With Vidhi</p>
          <p className="mt-2 max-w-xs">Structured courses and a Study Hub for ACCA and finance learners.</p>
        </div>
        <div>
          <p className="font-medium text-foreground">Learn</p>
          <ul className="mt-2 space-y-2">
            <li>
              <Link to="/courses" className="hover:text-primary">
                Courses
              </Link>
            </li>
            <li>
              <Link to="/study" className="hover:text-primary">
                Study Hub
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-foreground">Account</p>
          <ul className="mt-2 space-y-2">
            <li>
              <Link to="/login" className="hover:text-primary">
                Log in
              </Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-primary">
                Sign up
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-foreground">Legal</p>
          <ul className="mt-2 space-y-2">
            <li>
              <span className="cursor-not-allowed opacity-70">Terms (coming soon)</span>
            </li>
            <li>
              <span className="cursor-not-allowed opacity-70">Privacy (coming soon)</span>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl px-4 text-center text-xs">
        © {new Date().getFullYear()} ACCA With Vidhi. All rights reserved.
      </p>
    </footer>
  );
}
