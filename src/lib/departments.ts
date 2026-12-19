export const departments = [
  {
    name: "Cardiology",
    about: "Heart conditions, blood pressure and chest pain checks.",
    chip: "bg-cardio-soft text-cardio",
    dot: "bg-cardio",
  },
  {
    name: "Neurology",
    about: "Headaches, nerve problems, seizures and stroke recovery.",
    chip: "bg-neuro-soft text-neuro",
    dot: "bg-neuro",
  },
  {
    name: "Pediatrics",
    about: "Health care for babies, children and teenagers.",
    chip: "bg-peds-soft text-peds",
    dot: "bg-peds",
  },
  {
    name: "Dermatology",
    about: "Skin, hair and nail conditions, from rashes to acne.",
    chip: "bg-derm-soft text-derm",
    dot: "bg-derm",
  },
  {
    name: "Orthopedics",
    about: "Bones, joints, spine and sports injuries.",
    chip: "bg-ortho-soft text-ortho",
    dot: "bg-ortho",
  },
  {
    name: "General Medicine",
    about: "A first visit for fever, infections and everyday health concerns.",
    chip: "bg-general-soft text-general",
    dot: "bg-general",
  },
] as const;

export const departmentStyle = (name: string) =>
  departments.find((d) => d.name === name) ?? departments[5];
