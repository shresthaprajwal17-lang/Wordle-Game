export default function Tile({ letter, status, active }) {
  const className = ['tile', letter ? 'filled' : '', status, active ? 'active' : '']
    .filter(Boolean).join(' ');
  return <div className={className} aria-label={letter ? `Letter ${letter}` : 'Empty tile'}>{letter}</div>;
}
