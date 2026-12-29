import { Editor, Range, Transforms } from "slate";

export const withTitleBackspaceProtection = (editor: Editor) => {
  const { deleteBackward } = editor;

  editor.deleteBackward = (...args) => {
    const { selection } = editor;

    if (selection) {
      const [start] = Editor.edges(editor, selection);
      const isAtTitle = Editor.isStart(editor, start, [0]);

      // If we're at the start of the title element, prevent deleting it
      if (isAtTitle) {
        return;
      }

      // If we're at the start of the first block after an empty title,
      // move the cursor into the title (keeping the empty paragraph if it's the only one)
      if (
        Range.isCollapsed(selection) &&
        editor.children.length >= 2 &&
        Editor.isStart(editor, start, [1]) &&
        Editor.string(editor, [0]) === ""
      ) {
        if (editor.children.length > 2 && Editor.string(editor, [1]) === "") {
          Transforms.removeNodes(editor, { at: [1] });
        }
        Transforms.select(editor, Editor.end(editor, [0]));
        return;
      }
    }

    // Otherwise, proceed with normal deletion
    deleteBackward(...args);
  };

  return editor;
};
