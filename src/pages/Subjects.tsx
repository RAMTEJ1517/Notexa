import { FormEvent, useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { db } from '../firebase/app';
import {
  addDoc,
  collection,
  onSnapshot,
  query,
  serverTimestamp,
  orderBy,
  doc,
  deleteDoc,
  updateDoc
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';

interface Subject {
  id: string;
  name: string;
}

interface Chapter {
  id: string;
  title: string;
  className: string;
  content: string;
}

export default function Subjects() {
  const { user } = useAuth();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [newSubject, setNewSubject] = useState('');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [chapterTitle, setChapterTitle] = useState('');
  const [chapterClass, setChapterClass] = useState('');
  const [chapterContent, setChapterContent] = useState('');
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'users', user.uid, 'subjects'),
      orderBy('createdAt', 'asc')
    );
    const unsub = onSnapshot(q, (snap) => {
      const data: Subject[] = [];
      snap.forEach((d) => data.push({ id: d.id, name: d.data().name }));
      setSubjects(data);
      if (!selectedSubjectId && data.length > 0) {
        setSelectedSubjectId(data[0].id);
      }
    });
    return () => unsub();
  }, [user, selectedSubjectId]);

  useEffect(() => {
    if (!user || !selectedSubjectId) {
      setChapters([]);
      return;
    }
    const q = query(
      collection(db, 'users', user.uid, 'subjects', selectedSubjectId, 'chapters'),
      orderBy('createdAt', 'asc')
    );
    const unsub = onSnapshot(q, (snap) => {
      const data: Chapter[] = [];
      snap.forEach((d) => {
        const v = d.data() as any;
        data.push({
          id: d.id,
          title: v.title,
          className: v.className,
          content: v.content || ''
        });
      });
      setChapters(data);
      if (data.length && !activeChapterId) {
        const first = data[0];
        setActiveChapterId(first.id);
        setChapterTitle(first.title);
        setChapterClass(first.className);
        setChapterContent(first.content);
      }
    });
    return () => unsub();
  }, [user, selectedSubjectId, activeChapterId]);

  async function handleAddSubject(e: FormEvent) {
    e.preventDefault();
    if (!user || !newSubject.trim()) return;
    await addDoc(collection(db, 'users', user.uid, 'subjects'), {
      name: newSubject.trim(),
      createdAt: serverTimestamp()
    });
    setNewSubject('');
  }

  async function handleDeleteSubject(id: string) {
    if (!user) return;
    await deleteDoc(doc(db, 'users', user.uid, 'subjects', id));
    if (selectedSubjectId === id) {
      setSelectedSubjectId(null);
      setChapters([]);
      setActiveChapterId(null);
    }
  }

  function handleSelectChapter(ch: Chapter) {
    setActiveChapterId(ch.id);
    setChapterTitle(ch.title);
    setChapterClass(ch.className);
    setChapterContent(ch.content);
  }

  async function handleAddChapter(e: FormEvent) {
    e.preventDefault();
    if (!user || !selectedSubjectId || !chapterTitle.trim() || !chapterClass.trim()) return;
    await addDoc(collection(db, 'users', user.uid, 'subjects', selectedSubjectId, 'chapters'), {
      title: chapterTitle.trim(),
      className: chapterClass.trim(),
      content: chapterContent,
      createdAt: serverTimestamp()
    });
    setChapterTitle('');
    setChapterClass('');
    setChapterContent('');
    setActiveChapterId(null);
  }

  async function handleSaveChapter() {
    if (!user || !selectedSubjectId || !activeChapterId) return;
    await updateDoc(
      doc(db, 'users', user.uid, 'subjects', selectedSubjectId, 'chapters', activeChapterId),
      {
        title: chapterTitle,
        className: chapterClass,
        content: chapterContent
      }
    );
  }

  async function handleDeleteChapter(id: string) {
    if (!user || !selectedSubjectId) return;
    await deleteDoc(doc(db, 'users', user.uid, 'subjects', selectedSubjectId, 'chapters', id));
    if (activeChapterId === id) {
      setActiveChapterId(null);
      setChapterTitle('');
      setChapterClass('');
      setChapterContent('');
    }
  }

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <div className="flex flex-col gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Subjects</div>
              <div className="text-lg font-semibold">Subjects & Classes</div>
              <p className="text-xs text-gray-400 mt-1">
                Create subjects like English, Physics and map them to classes (Class 10, PU2, etc).
              </p>
            </div>
            <form onSubmit={handleAddSubject} className="flex gap-2">
              <Input
                label="New subject"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder="Eg. English"
              />
              <div className="flex items-end">
                <Button type="submit">Add</Button>
              </div>
            </form>
            <div className="max-h-72 overflow-y-auto mt-2 flex flex-col gap-2">
              {subjects.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedSubjectId(s.id)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm border ${
                    selectedSubjectId === s.id
                      ? 'border-violet-500 bg-violet-500/20'
                      : 'border-white/10 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <span>{s.name}</span>
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteSubject(s.id);
                    }}
                    className="text-xs text-gray-400 hover:text-red-400 cursor-pointer"
                  >
                    Delete
                  </span>
                </button>
              ))}
              {!subjects.length && (
                <div className="text-xs text-gray-500 mt-2">No subjects yet. Add your first subject above.</div>
              )}
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex flex-col gap-3 h-full">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Chapters</div>
              <div className="text-lg font-semibold">Chapters for selected subject</div>
              <p className="text-xs text-gray-400 mt-1">
                Create chapters and connect them to a particular class. Eg: Class 10 - Prose 1.
              </p>
            </div>
            <form onSubmit={handleAddChapter} className="flex flex-col gap-3">
              <Input
                label="Class"
                value={chapterClass}
                onChange={(e) => setChapterClass(e.target.value)}
                placeholder="Eg. Class 10"
              />
              <Input
                label="Chapter title"
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                placeholder="Eg. Ch 2 - A Letter to God"
              />
              <Button type="submit">Add / Save new chapter</Button>
            </form>
            <div className="flex-1 overflow-y-auto mt-3 flex flex-col gap-2">
              {chapters.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleSelectChapter(c)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs border ${
                    activeChapterId === c.id
                      ? 'border-violet-500 bg-violet-500/20'
                      : 'border-white/10 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <span className="text-left">
                    <div className="font-medium">{c.title}</div>
                    <div className="text-[10px] text-gray-400">{c.className}</div>
                  </span>
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteChapter(c.id);
                    }}
                    className="text-[10px] text-gray-400 hover:text-red-400 cursor-pointer"
                  >
                    Delete
                  </span>
                </button>
              ))}
              {!chapters.length && (
                <div className="text-xs text-gray-500 mt-2">
                  No chapters yet for this subject. Use the form above to add one.
                </div>
              )}
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex flex-col gap-3 h-full">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Notes</div>
              <div className="text-lg font-semibold">Chapter workspace</div>
              <p className="text-xs text-gray-400 mt-1">
                Write key points, summaries or answers here. It auto-saves to the current chapter.
              </p>
            </div>
            <textarea
              className="flex-1 w-full bg-black/40 border border-white/10 rounded-xl px-3 py-3 text-xs outline-none focus:border-violet-400 resize-none"
              placeholder="Type your chapter notes, Q&A, summaries, formulas..."
              value={chapterContent}
              onChange={(e) => setChapterContent(e.target.value)}
            />
            <div className="flex gap-2 justify-end">
              <Button type="button" onClick={handleSaveChapter}>
                Save changes
              </Button>
            </div>
            <div className="text-[10px] text-gray-500">
              Next: we can plug in AI to generate quizzes, flashcards and mindmaps from this chapter.
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
