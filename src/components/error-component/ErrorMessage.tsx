import './ErrorMessage.css';
import errorIcon from '../../assets/error.png';
import type { ReactNode } from 'react';

type ErrorMessageProps = {
  title?: string;
  message?: ReactNode; // ✅ כאן אנחנו מאפשרים JSX
  onRetry?: () => void;
};

export default function ErrorMessage({
  title = 'Oops! Something went wrong',
  message,
  onRetry,
}: ErrorMessageProps) {
  return (
    <div className="error-box">
      <div className="error-icon">
        <img src={errorIcon} alt="Error icon" />
      </div>
      <h2 className="error-title">{title}</h2>
      {message && <div className="error-message">{message}</div>}
      {onRetry && (
        <button className="error-retry" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
