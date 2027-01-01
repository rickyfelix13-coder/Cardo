import { useEffect, useState } from "react";

const DEFAULTS = { exclusivesEnabled: false, freeBeatSignup: false };

export function useStoreConfig() {
  const [config, setConfig] = useState(DEFAULTS);

  useEffect(() => {
    let active = true;
    fetch("/api/config")
      .then((response) => response.json())
      .then((data) => {
        if (!active) return;
        setConfig({
          exclusivesEnabled: Boolean(data.exclusivesEnabled),
          freeBeatSignup: Boolean(data.freeBeatSignup),
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return config;
}
