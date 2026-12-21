import styles from './Hud.module.css';
import { planetData } from '../../data';
import { useResources } from "../../useResources";

export default function PlanetSelect() {
    const { handlePlanetSelect, playingGame, handleDragStart } = useResources();

    return ( 
        <div className={styles.menuCard}>
            {planetData.map((planet, index) => (
                <div
                    key={planet.name}
                    className={styles.planetName}
                    onClick={() => {
                        if (!playingGame) handlePlanetSelect(index);
                    }}
                    onPointerDown={(event) => {
                        if (playingGame) handleDragStart(index, event);
                    }}
                    style={{
                        cursor: playingGame ? "grab" : "pointer",
                        touchAction: playingGame ? "none" : "auto",
                    }}
                >
                    <p>{planet.name}</p>
                    <div className={styles.divider}></div>
                </div>
            ))}
        </div>
    )
}