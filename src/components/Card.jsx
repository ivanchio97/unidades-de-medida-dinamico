import "../styles/Card.css";

export default function Card({ data, onAnswer }) {
  const { id, ran1, ran2, pre1, pre2, letras, valores, x, y } = data;

  const checkIzq = () => {
    const izq = ran1 * valores[pre1];
    const der = ran2 * valores[pre2];
    onAnswer(izq > der, id);
  };

  const checkDer = () => {
    const izq = ran1 * valores[pre1];
    const der = ran2 * valores[pre2];
    onAnswer(der > izq, id);
  };

  return (
    <div
      className="card"
      style={{ top: `${y}%`, left: `${x}%` }}
    >
      <button onClick={checkIzq}>
        {ran1} {letras[pre1]}
      </button>
      <div className="line"></div>
      <button onClick={checkDer}>
        {ran2} {letras[pre2]}
      </button>
    </div>
  );
}
