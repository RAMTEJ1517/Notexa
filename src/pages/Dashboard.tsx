import Layout from '../components/Layout';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card>
          <div className="flex flex-col gap-3">
            <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Start here</div>
            <div className="text-lg font-semibold">Subjects & Chapters</div>
            <p className="text-sm text-gray-400">
              Create subjects like English, Physics and break them into classes and chapters.
            </p>
            <Link
              to="/subjects"
              className="inline-flex text-xs px-3 py-1.5 rounded-full bg-violet-500/90 hover:bg-violet-400 text-white w-fit"
            >
              Open subjects →
            </Link>
          </div>
        </Card>
        <Card>
          <div className="flex flex-col gap-3">
            <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Revision</div>
            <div className="text-lg font-semibold">Templates & Tools</div>
            <p className="text-sm text-gray-400">
              Use smart templates, flashcards and quiz generators to revise faster.
            </p>
            <Link
              to="/templates"
              className="inline-flex text-xs px-3 py-1.5 rounded-full bg-white text-black hover:bg-gray-100 w-fit"
            >
              Browse templates →
            </Link>
          </div>
        </Card>
        <Card>
          <div className="flex flex-col gap-3">
            <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Library</div>
            <div className="text-lg font-semibold">Saved Notes</div>
            <p className="text-sm text-gray-400">
              View everything you have saved across subjects in one clean library.
            </p>
            <Link
              to="/library"
              className="inline-flex text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-100 w-fit"
            >
              Open library →
            </Link>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
