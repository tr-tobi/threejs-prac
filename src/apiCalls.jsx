

export const selectPlanet = async (index, planetData, planetMeshes, setFocusedPlanet, setPlanetIndex, setCurrentPlanet) => {
    const planet = planetData[index];
    const mesh = planetMeshes.current[index];
    if (!planet || !mesh) return;

    setFocusedPlanet(mesh);
    setPlanetIndex(index);

    try {
      const response = await fetch(
        `https://api.api-ninjas.com/v1/planets?name=${planet.name}`,
        {
          method: "GET",
          headers: {
            "X-API-Key": import.meta.env.VITE_API_KEY,
            "Content-Type": "application/json",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      setCurrentPlanet(await response.json());
    } catch (error) {
      console.error("Failed to fetch data:", error);
    }
  }
