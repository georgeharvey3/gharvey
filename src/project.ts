// The shape vite-imagetools returns for `?screenshot` imports (`as=picture`).
export interface Screenshot {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

export interface Project {
  name: string;
  /** The DNS label only. The card links to `https://<subdomain>.gharvey.dev`. */
  subdomain: string;
  description: string;
  screenshot: Screenshot;
}
