import { useEffect, useState } from "react";
import { loadFootProfile } from "./profile";

export function useHasFootProfile() {
  const [hasFootProfile, setHasFootProfile] = useState(false);

  useEffect(() => {
    let active = true;

    void loadFootProfile()
      .then((profile) => {
        if (active) setHasFootProfile(Boolean(profile));
      })
      .catch(() => {
        if (active) setHasFootProfile(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return hasFootProfile;
}
