// Teachers, referenced by `teacherId` in content/courses.ts.
export interface Teacher {
  /** Stable, URL-safe ID. */
  id: string;
  name: string;
  role: string;
  /** One sentence. */
  focus: string;
  /** The tool drawn on their plaque instead of a portrait. */
  tool: 'rib' | 'slab-roller' | 'glaze-brush';
}

export const teachers: Teacher[] = [
  { id: 'marisol', name: 'Marisol Ortega', role: 'Head of wheel', tool: 'rib',
    focus: 'Throws tall, teaches slow, and will make you re-centre until it feels easy.' },
  { id: 'theo', name: 'Theo Bancroft', role: 'Hand-building and Saturdays', tool: 'slab-roller',
    focus: 'Slab plates, coil planters and a firm belief that wonky is a choice.' },
  { id: 'june', name: 'June Okafor', role: 'Glaze and surface', tool: 'glaze-brush',
    focus: 'Keeps the glaze notebook, mixes every house glaze and runs the test-tile wall.' },
];

export function teacherById(id: string): Teacher {
  const teacher = teachers.find(entry => entry.id === id);
  if (!teacher) throw new Error(`teachers: no teacher with id "${id}"`);
  return teacher;
}
