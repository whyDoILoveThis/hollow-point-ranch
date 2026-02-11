interface SidebarProps {
  content: string;
}

export default function Sidebar({ content }: SidebarProps) {
  return (
    <aside className="w-full lg:w-80 xl:w-96 shrink-0">
      <div className="sticky top-8">
        <div className="bg-white/10 backdrop-blur-[6px] rounded-2xl border border-zinc-500/40 p-6 lg:p-8 [text-shadow:_0_1px_3px_rgb(0_0_0_/_40%)]">
          <h2 className="text-xl font-bold text-zinc-900 mb-4 flex items-center gap-2">
            <span className="text-amber-600">🌾</span> About Our Ranch
          </h2>
          {content ? (
            <div
              className="prose prose-sm max-w-none
                prose-headings:text-zinc-900 prose-headings:font-semibold
                prose-p:text-zinc-800 prose-p:leading-relaxed
                prose-a:text-amber-700 prose-a:no-underline hover:prose-a:underline
                prose-strong:text-zinc-900
                prose-ul:text-zinc-800 prose-ol:text-zinc-800
                prose-img:rounded-lg"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <p className="text-zinc-400 text-sm italic">
              Welcome to our ranch! Content coming soon.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
