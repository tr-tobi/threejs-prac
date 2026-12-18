import { Slider, Box } from "@mui/material";
import styles from "./OrbitSpeedController.module.css";

export default function OrbitSpeedController({ value, setValue, playingGame }) {
    const handleChange = (event, newValue) => {
        setValue(newValue)
    }

    return (
        <div className={styles.card} style={{ display : playingGame ? "none" : "block" }}>
            <h2>Orbit Speed</h2>
            <div className={styles.scrubber}>
                 <Box sx={{ width: 200 }}>
                    <Slider min={0} max={2} step={0.01} value={value} onChange={handleChange} />
                 </Box>
            </div>
            <h2>{value}x</h2>
        </div>
    )
}