'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Link from '@tiptap/extension-link';
import Underline from '@tiptap/extension-underline';
import Image from '@tiptap/extension-image';
import { useState, useEffect, useCallback } from 'react';

export default function TipTapEditor({ value, onChange, placeholder }) {
  const [isMounted, setIsMounted] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        // Disable H1 in the body — the post title is already H1
        heading: { levels: [2, 3, 4] },
      }),
      Placeholder.configure({
        placeholder: placeholder || 'Write your content here...',
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          class: 'text-cyan-600 underline',
          rel: 'noopener noreferrer',
          target: '_blank',
        },
      }),
      Underline,
      // Registered so existing <img> in content is preserved on load,
      // even though there's no toolbar button for it yet.
      Image.configure({
        HTMLAttributes: { class: 'rounded-lg max-w-full h-auto' },
      }),
    ],
    content: value || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          'prose prose-sm sm:prose-base max-w-none focus:outline-none min-h-[300px] p-4 text-gray-900',
      },
    },
    immediatelyRender: false,
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Sync external value into the editor without firing onUpdate (no feedback loop)
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '', false); // false = emitUpdate
    }
  }, [value, editor]);

  const setLink = useCallback(() => {
    if (!editor) return;
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);
    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor]);

  if (!isMounted) {
    return (
      <div className="h-64 bg-gray-100 rounded-lg animate-pulse flex items-center justify-center">
        <span className="text-gray-400">Loading editor...</span>
      </div>
    );
  }

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
      {/* Toolbar */}
      <div className="border-b border-gray-200 p-2 bg-gray-50 flex flex-wrap gap-1">
        <button
          onClick={() => editor?.chain().focus().toggleBold().run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('bold') ? 'bg-gray-200' : ''}`}
          type="button"
          title="Bold"
        >
          <strong>B</strong>
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleItalic().run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('italic') ? 'bg-gray-200' : ''}`}
          type="button"
          title="Italic"
        >
          <em>I</em>
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleUnderline().run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('underline') ? 'bg-gray-200' : ''}`}
          type="button"
          title="Underline"
        >
          <u>U</u>
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleStrike().run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('strike') ? 'bg-gray-200' : ''}`}
          type="button"
          title="Strikethrough"
        >
          <s>S</s>
        </button>
        <button
          onClick={setLink}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('link') ? 'bg-gray-200' : ''}`}
          type="button"
          title="Link"
        >
          🔗
        </button>
        <span className="w-px bg-gray-300 mx-1" />
        <button
          onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('heading', { level: 2 }) ? 'bg-gray-200' : ''}`}
          type="button"
        >
          H2
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('heading', { level: 3 }) ? 'bg-gray-200' : ''}`}
          type="button"
        >
          H3
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleHeading({ level: 4 }).run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('heading', { level: 4 }) ? 'bg-gray-200' : ''}`}
          type="button"
        >
          H4
        </button>
        <span className="w-px bg-gray-300 mx-1" />
        <button
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('bulletList') ? 'bg-gray-200' : ''}`}
          type="button"
        >
          • List
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('orderedList') ? 'bg-gray-200' : ''}`}
          type="button"
        >
          1. List
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleBlockquote().run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('blockquote') ? 'bg-gray-200' : ''}`}
          type="button"
          title="Blockquote"
        >
          ❝
        </button>
        <button
          onClick={() => editor?.chain().focus().toggleCodeBlock().run()}
          className={`p-2 rounded hover:bg-gray-200 transition ${editor?.isActive('codeBlock') ? 'bg-gray-200' : ''}`}
          type="button"
          title="Code block"
        >
          {'</>'}
        </button>
        <button
          onClick={() => editor?.chain().focus().setHorizontalRule().run()}
          className="p-2 rounded hover:bg-gray-200 transition"
          type="button"
          title="Horizontal rule"
        >
          ―
        </button>
        <span className="w-px bg-gray-300 mx-1" />
        <button
          onClick={() => editor?.chain().focus().undo().run()}
          className="p-2 rounded hover:bg-gray-200 transition"
          type="button"
          title="Undo"
        >
          ↩
        </button>
        <button
          onClick={() => editor?.chain().focus().redo().run()}
          className="p-2 rounded hover:bg-gray-200 transition"
          type="button"
          title="Redo"
        >
          ↪
        </button>
      </div>

      {/* Editor Content */}
      <EditorContent editor={editor} className="min-h-[300px]" />
    </div>
  );
}