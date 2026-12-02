export interface SpecificationGroup {
  title: string;
  id?: string;
  entries: ReadonlyArray<readonly [string, string]>;
}
