import { Slider, Box } from "@mui/material";
import styles from "./OrbitSpeedController.module.css";
import { useState } from "react";

export default function OrbitSpeedController({value, setValue}) {
    const handleChange = (event, newValue) => {
        setValue(newValue)
    }

    return (
        <div className={styles.card}>
            <h2>Pause</h2>
            <h2>SPEED</h2>
            <div className={styles.scrubber}>
                 <Box sx={{ width: 200 }}>
                    <Slider min={0} max={2} step={0.01} value={value} onChange={handleChange} />
                 </Box>
            </div>
            <h2>1x</h2>
        </div>
    )
}