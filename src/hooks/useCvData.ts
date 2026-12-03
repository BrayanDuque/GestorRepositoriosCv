import { useEffect, useState } from "react";
import type { CvData } from "../types/cv";

const emptyCv: CvData = {
  fullName: "",
  headline: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  profile: "",
  languages: "",
  extraSkills: "",
  showPhoto: false,
  experience: [],
  education: [],
};

export function useCvData(username: string) {
  const key = `cv:${username}`;

  const [cv, setCv] = useState<CvData>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? { ...emptyCv, ...JSON.parse(raw) } : emptyCv;
    } catch {
      return emptyCv;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(cv));
    } catch {
      // si el navegador bloquea el almacenamiento, simplemente no se guarda
    }
  }, [key, cv]);

  return [cv, setCv] as const;
}