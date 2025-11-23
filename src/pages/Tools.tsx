import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { useState } from 'react';

export default function Tools() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'quiz' | 'flashcards' | 'mindmap'>('quiz');

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card>
          <div className="flex flex-col gap-3">
            <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Tools</div>
            <div className="text-lg font-semibold">AI-ready tools</div>
            <p className="text-xs text-gray-400">
              Paste any chapter notes or textbook content here and choose what you want to generate.
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              <button
                onClick={() => setMode('quiz')}
                className={`text-[11px] px-3 py-1.5 rounded-full ${
                  mode === 'quiz' ? 'bg-violet-500 text-white' : 'bg-white/5 text-gray-200'
                }`}
              >
                Quiz questions
              </button>
              <button
                onClick={() => setMode('flashcards')}
                className={`text-[11px] px-3 py-1.5 rounded-full ${
                  mode === 'flashcards' ? 'bg-violet-500 text-white' : 'bg-white/5 text-gray-200'
                }`}
              >
                Flashcards
              </button>
              <button
                onClick={() => setMode('mindmap')}
                className={`text-[11px] px-3 py-1.5 rounded-full ${
                  mode === 'mindmap' ? 'bg-violet-500 text-white' : 'bg-white/5 text-gray-200'
                }`}
              >
                Mindmap
              </button>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex flex-col gap-3 h-full">
            <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Input</div>
            <textarea
              className="flex-1 w-full bg-black/40 border border-white/10 rounded-xl px-3 py-3 text-xs outline-none focus:border-violet-400 resize-none"
              placeholder="Paste any chapter content, notes or textbook paragraphs here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button type="button" className="self-end">
              Generate (wire to API later)
            </Button>
          </div>
        </Card>
        <Card>
          <div className="flex flex-col gap-3 h-full">
            <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Preview</div>
            <div className="text-sm font-semibold mb-1">
              {mode === 'quiz' && 'Quiz preview'}
              {mode === 'flashcards' && 'Flashcards preview'}
              {mode === 'mindmap' && 'Mindmap preview'}
            </div>
            <p className="text-xs text-gray-400">
              This area will show AI generated output. For now, this is a placeholder area so you can demo the flow to
              your sir and then later plug in OpenAI or any other provider.
            </p>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
