export interface User {
  id: string;
  email: string;
  displayName: string | null;
  createdAt: Date;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  folderId: string | null;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Folder {
  id: string;
  name: string;
  createdAt: Date;
}
