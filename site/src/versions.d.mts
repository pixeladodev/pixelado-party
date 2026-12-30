export interface GuideVersion {
  /** The version line (or frozen exact version), such as "0.2.x" or "0.1.2". */
  id: string;
  /** The number shown in the selector; the selector adds "beta" while `beta` is true. */
  label: string;
  beta: boolean;
}

export declare const versions: GuideVersion[];
export declare const defaultVersion: string;
/** The release the default line ships today: installer assets and captures live under this version. */
export declare const currentRelease: string;
/** Installer URL per system; null while it cannot be downloaded yet. */
export declare const downloads: { bananaos: string | null; muos: string | null };

export declare const repoUrl: string;
export declare const pinnedReleaseUrl: Record<string, string>;
export declare function releaseUrlFor(version: string): string;
export declare const installer012Url: string;
export declare const zip012Url: string;
