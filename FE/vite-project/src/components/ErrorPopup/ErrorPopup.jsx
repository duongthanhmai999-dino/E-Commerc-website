import './ErrorPopup.css';

export default function ErrorPopup({ errorMsg, setErrorMgs }) {
  return (
    <>
      {errorMsg && (
        <div className="error-popup">
          <span>⚠️ {errorMsg}</span>
          <button
            className="error-popup-close"
            onClick={(e) => {
              setErrorMgs('');
              e.stopPropagation();
            }}
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}
