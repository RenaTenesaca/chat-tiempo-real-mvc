export default function MessageComposer({ value, onChange, onSend, disabled }) {
  return (
    <form className="composer" onSubmit={event => { event.preventDefault(); onSend(); }}>
      <input aria-label="Mensaje" placeholder="Escribe un mensaje…" value={value} onChange={event => onChange(event.target.value)} maxLength={4000} />
      <button className="primary" disabled={disabled || !value.trim()}>Enviar</button>
    </form>
  );
}
