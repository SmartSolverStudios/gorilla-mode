export type CompoundExercise = {
  name: string;
  setsReps: string;
  notes: string;
};

export type CircuitItem = {
  name: string;
  duration?: string;
  badge?: string;
  note?: string;
  pair?: string;
};

export type ExtraItem = {
  label: string;
  detail?: string;
  icon:
    | "extra"
    | "cardio"
    | "sauna"
    | "neck"
    | "mobility";
};

export type WorkoutDay = {
  id: string;
  pageNumber: string;
  title: string;
  titleAccent?: string;
  icon: "arm" | "leg" | "chest" | "back" | "core";
  compounds: CompoundExercise[];
  circuit: {
    rounds: string;
    items: CircuitItem[];
  };
  extras: ExtraItem[];
  hasNotes?: boolean;
};

export const workoutDays: WorkoutDay[] = [
  {
    id: "arm",
    pageNumber: "02",
    title: "ARM",
    titleAccent: "DAY",
    icon: "arm",
    compounds: [
      {
        name: "Military Press",
        setsReps: "2 zwaar · 4–8",
        notes: "Opwarmen licht, daarna 2 sets zwaar",
      },
      {
        name: "Pull-ups",
        setsReps: "2 × max",
        notes: "Eventueel met gewicht",
      },
      {
        name: "Dips",
        setsReps: "2 × max",
        notes: "Eventueel met gewicht",
      },
    ],
    circuit: {
      rounds: "2–3 RONDEN",
      items: [
        {
          name: "Slee Pull Duo",
          duration: "1:30",
        },
        {
          name: "Dagestan Push-ups",
          duration: "1:00",
          pair: "Buik Roller",
          note: "1 persoon / 1 persoon · daarna wisselen",
        },
        {
          name: "Zweepslagen",
          duration: "1:00",
          pair: "Dumbbell Biceps",
          note: "Daarna wisselen",
        },
      ],
    },
    extras: [
      { label: "Extra", detail: "Vrije invulling", icon: "extra" },
      { label: "Cardio", detail: "Traplopen", icon: "cardio" },
      { label: "Sauna", icon: "sauna" },
      { label: "Nek", icon: "neck" },
      { label: "Lenigheid", icon: "mobility" },
    ],
    hasNotes: true,
  },
  {
    id: "leg",
    pageNumber: "03",
    title: "LEG",
    titleAccent: "DAY",
    icon: "leg",
    compounds: [
      {
        name: "Squat",
        setsReps: "4 sets · 4–8",
        notes: "2 lichte sets · 2 zware sets",
      },
      {
        name: "Romanian Deadlift",
        setsReps: "4 sets · 4–8",
        notes: "2 lichte sets · 2 zware sets",
      },
    ],
    circuit: {
      rounds: "2–3 RONDEN",
      items: [
        {
          name: "Thai Lunges",
          badge: "Weighted",
          note: "Heen en terug",
        },
        {
          name: "Slee Push",
          note: "Omstebeurt",
        },
        {
          name: "PBB",
          duration: "1:00",
        },
        {
          name: "KB onderarm / schaamtestand",
          duration: "1:00",
          note: "Daarna wisselen",
        },
        {
          name: "Box Step Ups",
          duration: "1:00",
          note: "Knie omhoog",
        },
      ],
    },
    extras: [
      {
        label: "Cardio",
        detail: "Traplopen indien mogelijk",
        icon: "cardio",
      },
      { label: "Sauna", icon: "sauna" },
      { label: "Nek", icon: "neck" },
      { label: "Lenigheid", icon: "mobility" },
    ],
  },
  {
    id: "chest",
    pageNumber: "04",
    title: "CHEST",
    titleAccent: "DAY",
    icon: "chest",
    compounds: [
      {
        name: "Ring Push-ups",
        setsReps: "2 × max",
        notes: "Volledige range",
      },
      {
        name: "Cable Chest Fly / Press",
        setsReps: "2 sets",
        notes: "Controleer de eccentric",
      },
    ],
    circuit: {
      rounds: "2–3 RONDEN",
      items: [
        { name: "2 Kettlebell Swings" },
        { name: "Corebell Press" },
        { name: "Yahu Stang Chest Focus", badge: "Test" },
        { name: "Archer Push-ups" },
        { name: "Spiderman Crunches" },
        { name: "Super KB Overhead Press" },
        { name: "15 Air Squats" },
        { name: "Wide Push-ups" },
      ],
    },
    extras: [
      { label: "Sauna", icon: "sauna" },
      { label: "Nek", icon: "neck" },
      { label: "Lenigheid", icon: "mobility" },
    ],
  },
  {
    id: "back",
    pageNumber: "05",
    title: "BACK",
    titleAccent: "DAY",
    icon: "back",
    compounds: [
      {
        name: "Deadlift",
        setsReps: "4 sets",
        notes: "2 lichte sets · 2 zware sets",
      },
      {
        name: "Yahu Pull Stang",
        setsReps: "4 sets · 4–6",
        notes: "2 lichte sets · 2 zware sets",
      },
    ],
    circuit: {
      rounds: "2–3 RONDEN",
      items: [
        { name: "Kettlebell Pull" },
        { name: "Slee Pull" },
        { name: "Buik Roller" },
        { name: "Pull-ups" },
        { name: "Farmer Walk" },
        { name: "Squadzak Halo" },
        { name: "Australian Pull-ups" },
      ],
    },
    extras: [
      { label: "Cardio", detail: "Traplopen", icon: "cardio" },
      { label: "Sauna", icon: "sauna" },
      { label: "Nek", icon: "neck" },
      { label: "Lenigheid", icon: "mobility" },
    ],
  },
  {
    id: "abs",
    pageNumber: "06",
    title: "ABS",
    titleAccent: "NECK · TRAPS",
    icon: "core",
    compounds: [
      {
        name: "−45° Weighted Sit-ups",
        setsReps: "2 × max",
        notes: "Volledige controle",
      },
      {
        name: "Bench Weighted Neck",
        setsReps: "Progressief",
        notes: "Gecontroleerde range",
      },
    ],
    circuit: {
      rounds: "2–3 RONDEN",
      items: [
        {
          name: "Buik Roller",
          duration: "1:00",
        },
        {
          name: "Liggende Nek",
          duration: "1:00",
          note: "Daarna wisselen",
        },
        {
          name: "Kettlebell Traps",
          duration: "1:00",
        },
        {
          name: "Luik Abs",
          duration: "1:00",
        },
        {
          name: "2 KB Swings",
        },
        {
          name: "Gear 2 Push",
          pair: "Push-ups",
          note: "Totdat partner klaar is · daarna wisselen",
        },
        {
          name: "Liggende Nek",
          duration: "2×30s",
        },
        {
          name: "Infinity Ball Abs",
        },
      ],
    },
    extras: [
      { label: "Cardio", detail: "Traplopen", icon: "cardio" },
      { label: "Sauna", icon: "sauna" },
      { label: "Lenigheid", icon: "mobility" },
    ],
  },
];
