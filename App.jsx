import FichaCacador from "./components/FichaCacador";
import SeloDaGuilda from "./components/SeloDaGuilda";
import FichaCriatura from "./components/FichaCriatura";
import "./App.css";

export default function PainelDeConvocacao() {
  return (
    <div className="mural">
      <h1>Painel de Convocação</h1>

      <FichaCacador
        nome="Kaelen"
        especialidade="Arqueira"
        armaPrincipal="Arco Élfico"
        nivelPericia={8}
      />

      <FichaCacador
        nome="Doran"
        especialidade="Guerreiro"
        armaPrincipal="Machado de Runas"
        nivelPericia={6}
      />

      <SeloDaGuilda>
        <FichaCacador
          nome="Linnea"
          especialidade="Alquimista"
          armaPrincipal="Poções de Névoa"
          nivelPericia={9}
        />
      </SeloDaGuilda>

      <h1>Criaturas Avistadas</h1>

      <FichaCriatura
        nome="Bruma Sombria"
        tipo="Criatura da Névoa"
        ameaca={7}
        ultimoAvistamento="Floresta de Aethermoor"
      />
    </div>
  );
}
