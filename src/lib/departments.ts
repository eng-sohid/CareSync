export const departments = [
  { name: "Cardiology", chip: "bg-cardio-soft text-cardio", dot: "bg-cardio" },
  { name: "Neurology", chip: "bg-neuro-soft text-neuro", dot: "bg-neuro" },
  { name: "Pediatrics", chip: "bg-peds-soft text-peds", dot: "bg-peds" },
  { name: "Dermatology", chip: "bg-derm-soft text-derm", dot: "bg-derm" },
  { name: "Orthopedics", chip: "bg-ortho-soft text-ortho", dot: "bg-ortho" },
  {
    name: "General Medicine",
    chip: "bg-general-soft text-general",
    dot: "bg-general",
  },
] as const;

export const departmentStyle = (name: string) =>
  departments.find((d) => d.name === name) ?? departments[5];
