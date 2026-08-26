function FichaCriatura({ nome, tipo, ameaca, ultimoAvistamento }) {
  return (
    <div className="ficha-criatura">
      <h2>{nome}</h2>
      <p>Tipo: {tipo}</p>
      <p>Nível de ameaça: {ameaca}</p>
      <p>Último avistamento: {ultimoAvistamento}</p>
    </div>
  );
}

export default FichaCriatura;
