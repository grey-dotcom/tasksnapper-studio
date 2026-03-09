import TaskCapturePage from '@/components/task-capture-page';

export default function Home() {
  return (
    <main className="flex h-full w-full flex-col items-center justify-center bg-gray-100 dark:bg-[#101922]">
      <div className="relative w-96 h-full mx-auto bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <TaskCapturePage />
      </div>
    </main>
  );
}
