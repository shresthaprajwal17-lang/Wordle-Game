const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL'];

export default function Keyboard({ onKeyPress, keyStatuses }) {
  function renderKey(key) {
    const status = keyStatuses[key] || '';
    return (
      <button
        type="button"
        key={key}
        className={`key ${status}`}
        onClick={() => onKeyPress(key)}
        aria-label={key}
      >
        {key}
      </button>
    );
  }

  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {KEY_ROWS.map((row) => (
        <div className="keyboard-row" key={row}>
          {row.split('').map(renderKey)}
        </div>
      ))}
      <div className="keyboard-row bottom-row">
        <button className="key utility-key" onClick={() => onKeyPress('ENTER')}>ENTER</button>
        {'ZXCVBNM'.split('').map(renderKey)}
        <button className="key utility-key" onClick={() => onKeyPress('BACKSPACE')} aria-label="Backspace">⌫</button>
      </div>
    </div>
  );
}
