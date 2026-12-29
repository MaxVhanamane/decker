import { RenderElementProps, useSlateSelector, useSlateStatic } from "slate-react";
import { memo } from "react";
import { Text } from "slate";
import { ParagraphElementType } from "../../../../types/textEditorTypes";
import { indentMargin } from "../../../../utils/constants";

const ParagraphElement = memo(
  ({ element, attributes, children }: RenderElementProps) => {
    const editor = useSlateStatic();
    const hasTwoElements = useSlateSelector(
      (ed) => ed.children.length === 2
    );
    const paragraphElement = element as ParagraphElementType;
    // Early exit: if there are more than 2 elements, this can't be the special paragraph
    if (!hasTwoElements || editor.children[1] !== element) {
      return (
        <p
          style={{
            marginLeft: paragraphElement.indentLevel
              ? indentMargin * paragraphElement.indentLevel
              : 0,
          }}
          {...attributes}
          className="relative outline-none mb-1.5"
        >
          {children}
        </p>
      );
    }

    // Only now check if empty (this will only run for the special paragraph)
    const isEmpty =
      element.children.length === 1 &&
      Text.isText(element.children[0]) &&
      element.children[0].text === "";
    return (
      <p
        style={{
          marginLeft: paragraphElement.indentLevel
            ? indentMargin * paragraphElement.indentLevel
            : 0,
        }}
        {...attributes}
        className="relative outline-none mb-1.5 slate-placeholder-paragraph"
        data-placeholder="Write your note, use '/' for commands..."
        data-is-empty-paragraph={isEmpty.toString()}
      >
        {children}
      </p>
    );
  }
);

export default memo(ParagraphElement);
