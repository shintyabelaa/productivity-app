import { ref, type Ref } from 'vue';

const STORAGE_KEY = 'notes';

type Note = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

const notes: Ref<Note[]> = ref<Note[]>([]);

// Load from localStorage on initialization
const loadNotes = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    notes.value = JSON.parse(stored);
  }
};

// Save to localStorage
const saveNotes = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.value));
};

export function useNotesStore() {
  const addNote = (title: string, content: string = '') => {
    const note = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    notes.value.push(note);
    saveNotes();
    return note;
  };

  const updateNote = (id: number, title: string, content: string) => {
    const note = notes.value.find((n) => n.id === id);
    if (note) {
      note.title = title;
      note.content = content;
      note.updatedAt = new Date().toISOString();
      saveNotes();
    }
  };

  const deleteNote = (id: number) => {
    notes.value = notes.value.filter((n) => n.id !== id);
    saveNotes();
  };

  const getAllNotes = () => notes.value;

  const getNoteById = (id: number) => notes.value.find((n) => n.id === id);

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    getAllNotes,
    getNoteById,
    loadNotes,
  };
}
