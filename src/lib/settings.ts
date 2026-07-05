export interface WorkbenchSettings {
  currentProjectId: string | null;
  theme: "light" | "dark" | "system";
  localOnly: true;
  showSeedDataBanner: boolean;
  updatedAt: string;
}

export function createDefaultSettings(): WorkbenchSettings {
  return {
    currentProjectId: null,
    theme: "system",
    localOnly: true,
    showSeedDataBanner: true,
    updatedAt: new Date().toISOString(),
  };
}
