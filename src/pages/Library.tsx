import Layout from '../components/Layout';
import Card from '../components/Card';

export default function Library() {
  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card>
          <div className="flex flex-col gap-3">
            <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Overview</div>
            <div className="text-lg font-semibold">All your saved notes</div>
            <p className="text-sm text-gray-400">
              This page will aggregate notes from all subjects and chapters so you can search and quickly jump into any topic.
            </p>
          </div>
        </Card>
        <Card>
          <div className="flex flex-col gap-3">
            <div className="text-xs uppercase tracking-[0.2em] text-gray-500">Coming soon</div>
            <div className="text-lg font-semibold">Search, filters & uploads</div>
            <p className="text-sm text-gray-400">
              We can extend this to support image uploads from camera, PDF uploads and AI summaries directly from your study material.
            </p>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
