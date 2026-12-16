export type PublicationFile = {
  src: `/audio/${string}` | `/documents/${string}`;
  kind: "audio" | "document";
  status: "pending" | "approved";
  copyright: string;
  downloadable: boolean;
};

export const publicationFiles: Readonly<Record<string, PublicationFile>> = {};
