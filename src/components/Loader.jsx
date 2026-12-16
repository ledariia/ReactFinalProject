export function Loader({ message = 'Завантаження даних із countries.dev...' }) {
  return (
    <div className="state-box" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p className="state-box__text">{message}</p>
    </div>
  );
}
