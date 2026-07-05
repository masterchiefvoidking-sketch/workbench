export type WorkspaceFileKind = "source" | "config" | "doc" | "other";

export interface WorkspaceFile {
  id: string;
  projectId: string;
  name: string;
  path: string;
  kind: WorkspaceFileKind;
  createdAt: string;
  updatedAt: string;
}

export interface CreateWorkspaceFileInput {
  projectId: string;
  name: string;
  path: string;
  kind?: WorkspaceFileKind;
}
