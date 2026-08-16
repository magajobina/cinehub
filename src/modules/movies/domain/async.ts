// Тут ли этот файл должен быть? Этот async же ко всему проекту относится, а не только к movies

export type Async<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };