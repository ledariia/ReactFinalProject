export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-box state-box--error" role="alert">
      <h2>Не вдалося завантажити дані</h2>
      <p className="state-box__text">{message || 'Сталася мережева помилка.'}</p>
      {onRetry && (
        <button type="button" className="btn btn--primary" onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  );
}
