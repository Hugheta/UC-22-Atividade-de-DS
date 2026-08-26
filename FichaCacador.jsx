function FichaCacador({ nome, especialidade, armaPrincipal, nivelPericia }) {
  return (
    <div className="ficha-cacador">
      <h2>{nome}</h2>
      <p>Especialidade: {especialidade}</p>
      <p>Arma principal: {armaPrincipal}</p>
      <p>Perícia: {nivelPericia}</p>
    </div>
  );
}

export default FichaCacador;
