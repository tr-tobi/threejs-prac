import { useContext } from "react";
import { ResourceContext } from "./ResourceContext";

export function useResources() {
  const resources = useContext(ResourceContext);

  if (resources === undefined) {
    throw new Error("useResources must be used within a ResourceProvider.");
  }

  return resources;
}
