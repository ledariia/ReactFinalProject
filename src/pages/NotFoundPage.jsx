import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="state-box">
      <div className="not-found__code">404</div>
      <h1>Сторінку не знайдено</h1>
      <p className="state-box__text">
        Такої адреси в атласі GeoLens не існує. Поверніться на інтерактивну карту світу.
      </p>
      <Link to="/" className="btn btn--primary">
        ← На головну (Карта)
      </Link>
    </section>
  );
}
