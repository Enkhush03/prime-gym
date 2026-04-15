export const member = {
  name: 'Бат-Эрдэнэ',
  id: '88291',
  avatar: '👤',
  attendance: '24/30',
  streak: '5 хоног',
  weight: 82.5,
  weightDelta: '-0.5кг',
  bmi: 24.2,
  bmiLabel: 'Хэвийн',
  muscleMass: 38.4,
  muscleDelta: '+0.2кг',
};

export const todayWorkout = [
  {
    id: 1,
    title: 'Штангаар цээж шахах',
    sets: '4 оролт',
    reps: '8-10 давталт',
    image: '🏋️',
    completed: true,
  },
  {
    id: 2,
    title: 'Гантелиар мөрний хажуу тийш өргөлт',
    sets: '3 оролт',
    reps: '12-15 давталт',
    image: '💪',
    completed: true,
  },
  {
    id: 3,
    title: 'Гурмасан булчин доош дарах',
    sets: '3 оролт',
    reps: '15 давталт',
    image: '🔥',
    completed: false,
  },
];

export const exercises = [
  { id: 1, title: 'Squats (Суульт)', category: 'Хүчний', duration: '15 мин', extra: '4 сет', cover: 'linear-gradient(160deg, rgba(255,138,91,.95), rgba(28,20,17,.2)), url()', emoji: '🏋️' },
  { id: 2, title: 'Running (Гүйлт)', category: 'Кардио', duration: '30 мин', extra: '450 ккал', cover: 'linear-gradient(160deg, rgba(86,207,255,.65), rgba(141,44,133,.55))', emoji: '🏃' },
  { id: 3, title: 'Push-ups (Суниалт)', category: 'Хүчний', duration: '10 мин', extra: '3 сет', cover: 'linear-gradient(160deg, rgba(191,203,209,.55), rgba(9,11,18,.9))', emoji: '🤸' },
  { id: 4, title: 'Full Body Stretch', category: 'Сунгалт', duration: '20 мин', extra: 'амралт', cover: 'linear-gradient(160deg, rgba(241,153,62,.7), rgba(51,18,4,.95))', emoji: '🧘' },
  { id: 5, title: 'Pull-ups (Турник)', category: 'Хүчний', duration: '12 мин', extra: '5 сет', cover: 'linear-gradient(160deg, rgba(231,132,40,.75), rgba(17,20,30,.95))', emoji: '🦾' },
];

export const branches = [
  {
    id: 1,
    name: 'Төв салбар',
    district: 'Хан-Уул дүүрэг',
    waitTime: '~12 мин',
    occupancy: '89% дүүрэн',
    status: 'busy',
  },
  {
    id: 2,
    name: 'Зүүн салбар',
    district: 'Күнц дүүрэг',
    status: 'open',
    note: 'Одоо нээлттэй',
  },
  {
    id: 3,
    name: 'Баруун салбар',
    district: 'Хархорин',
    status: 'closed',
    note: 'Хаалттай · 06:00-д нээгдэнэ',
  },
];

export const announcements = [
  {
    id: 1,
    tag: 'Шинэ тоног төхөөрөмж',
    title: 'Prime East-д шинэ кардио төхөөрөмжүүд ирлээ.',
  },
  {
    id: 2,
    tag: 'Акц',
    title: 'Manager approval-тэй гишүүнчлэлийн шинэ урамшуулал эхэллээ.',
  },
];

export const attendanceCalendar = [
  1,2,3,5,7,8,9,10,12,15,16
];

export const nutritionHints = [
  'Уураг 140–160г',
  'Ус 2.5–3л',
  'Илчлэг 2400–2600',
];
