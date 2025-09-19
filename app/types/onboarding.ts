export interface AllFormData {
  projectName: string;
  category: string;
  companySize: { range: number; label: string };
  deadline: { range: number; label: string };
  budget: { range: number; label: string };
  clientRole: string;
}
export type SetData = React.Dispatch<React.SetStateAction<AllFormData>>;
