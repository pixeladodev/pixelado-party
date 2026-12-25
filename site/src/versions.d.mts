export interface GuideVersion {
  /** The folder and URL segment, such as "0.1.2". */
  id: string;
  /** The number shown in the selector; the selector adds "beta" while `beta` is true. */
  label: string;
  beta: boolean;
}

export declare const versions: GuideVersion[];
export declare const defaultVersion: string;
/** Installer URL per system; null while it cannot be downloaded yet. */
export declare const downloads: { bananaos: string | null; muos: string | null };
