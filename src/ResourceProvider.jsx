import { ResourceContext } from "./ResourceContext";

export function ResourceProvider({ resources, children }) {
  return (
    <ResourceContext.Provider value={resources}>
      {children}
    </ResourceContext.Provider>
  );
}
