import { Slider, Box } from "@mui/material";
import styles from "./OrbitSpeedController.module.css";
import { useResources } from "../../useResources";

export default function OrbitSpeedController() {
    const { orbitSpeed, setOrbitSpeed, playingGame } = useResources();

    const handleChange = (event, newValue) => {
        setOrbitSpeed(newValue)
    }

    return (
        <div className={styles.card} style={{ display: playingGame ? "none" : "flex" }}>
            <h2>Orbit Speed</h2>
            <div className={styles.scrubber}>
                 <Box sx={{ width: "min(200px, 100%)" }}>
                    <Slider min={0} max={2} step={0.01} value={orbitSpeed} onChange={handleChange} />
                 </Box>
            </div>
            <h2>{orbitSpeed}x</h2>
        </div>
    )
}