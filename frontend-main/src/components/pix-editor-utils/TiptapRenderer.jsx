import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import './TiptapRenderer.css';

/**
 * TiptapRenderer - A read-only component for rendering Tiptap content
 * This is more performant and React-friendly than generateHTML
 */
const TiptapRenderer = ({ content, className, style }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      Color,
    ],
    content: content,
    editable: false, // Read-only mode
    editorProps: {
      attributes: {
        class: `tiptap-renderer ${className || ''}`,
      },
    },
  }, [content]);

  if (!editor) {
    return null;
  }

  return (
    <div style={style}>
      <EditorContent editor={editor} />
    </div>
  );
};

export default TiptapRenderer;
