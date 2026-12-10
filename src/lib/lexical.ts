type LexicalParagraphBlock =
  | { type: 'heading'; tag: 'h2' | 'h3'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }

function makeTextNode(text: string) {
  return {
    type: 'text',
    detail: 0,
    format: 0,
    mode: 'normal',
    style: '',
    text,
    version: 1,
  }
}

export function buildLexicalDocument(blocks: LexicalParagraphBlock[]) {
  return {
    root: {
      type: 'root',
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      version: 1,
      children: blocks.map((block) => {
        if (block.type === 'heading') {
          return {
            type: 'heading',
            tag: block.tag,
            direction: 'ltr' as const,
            format: '' as const,
            indent: 0,
            version: 1,
            children: [makeTextNode(block.text)],
          }
        }
        if (block.type === 'list') {
          return {
            type: 'list',
            listType: 'bullet',
            start: 1,
            tag: 'ul',
            direction: 'ltr' as const,
            format: '' as const,
            indent: 0,
            version: 1,
            children: block.items.map((item, index) => ({
              type: 'listitem',
              value: index + 1,
              direction: 'ltr' as const,
              format: '' as const,
              indent: 0,
              version: 1,
              children: [makeTextNode(item)],
            })),
          }
        }
        return {
          type: 'paragraph',
          direction: 'ltr' as const,
          format: '' as const,
          indent: 0,
          textFormat: 0,
          textStyle: '',
          version: 1,
          children: [makeTextNode(block.text)],
        }
      }),
    },
  }
}
