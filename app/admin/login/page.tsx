import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="card p-8">
        <h1 className="heading text-4xl text-flame">Accedi</h1>
        <p className="mt-2 text-muted">
          Area riservata a chi gestisce i pupi sulla mappa.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
