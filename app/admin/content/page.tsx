"use client";

import { useEffect, useState, useMemo } from "react";
import { Save } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import React Quill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });
import "react-quill-new/dist/quill.snow.css";

export default function ContentAdmin() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ color: [] }, { background: [] }],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ align: [] }],
        ["link", "image"],
        ["blockquote"],
        ["clean"],
      ],
    }),
    [],
  );

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "list",
    "align",
    "link",
    "image",
    "blockquote",
  ];

  useEffect(() => {
    fetchContent();
  }, []);

  async function fetchContent() {
    try {
      const res = await fetch("/api/content");
      const data = await res.json();
      setContent(data.value || "");
    } catch (error) {
      console.error("Error fetching content:", error);
    } finally {
      setLoading(false);
    }
  }

  async function saveContent() {
    setSaving(true);
    setSaved(false);
    try {
      await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value: content }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error("Error saving content:", error);
      alert("Error saving content. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            Sidebar Text
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
            This content appears in the sidebar on the public site. Use the
            editor to format headings, lists, bold text, etc.
          </p>
        </div>
        <button
          onClick={saveContent}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 disabled:opacity-50 transition-colors"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden">
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          modules={modules}
          formats={formats}
          className="[&_.ql-editor]:min-h-[400px] [&_.ql-editor]:whitespace-normal [&_.ql-editor]:overflow-wrap-anywhere [&_.ql-toolbar]:border-b [&_.ql-toolbar]:border-zinc-200 dark:[&_.ql-toolbar]:border-zinc-700 [&_.ql-container]:border-0 dark:[&_.ql-editor]:text-zinc-100 dark:[&_.ql-toolbar]:bg-zinc-800/50 dark:[&_.ql-stroke]:stroke-zinc-400 dark:[&_.ql-fill]:fill-zinc-400 dark:[&_.ql-picker-label]:text-zinc-400"
          placeholder="Write about your ranch, your animals, your story..."
        />
      </div>

      {/* Preview */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
          Preview
        </h2>
        <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
          <div
            className="prose prose-sm prose-zinc dark:prose-invert max-w-none
              prose-headings:text-zinc-800 prose-headings:font-semibold dark:prose-headings:text-zinc-100
              prose-p:text-zinc-600 prose-p:leading-relaxed dark:prose-p:text-zinc-300
              prose-a:text-amber-600 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-zinc-700 dark:prose-strong:text-zinc-200
              prose-ul:text-zinc-600 prose-ol:text-zinc-600 dark:prose-ul:text-zinc-300 dark:prose-ol:text-zinc-300"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      </div>
    </div>
  );
}
