// SPDX-License-Identifier: MPL-2.0
import MarkdownIt from 'markdown-it';

// Raw HTML is tokenized so the allowlist can reject it, including comments.
const md = new MarkdownIt('commonmark', {html: true});
const blocks = /^(paragraph|ordered_list|bullet_list|list_item|blockquote)_(open|close)$/;
const spans = /^(text|softbreak|hardbreak|(strong|em|link)_(open|close))$/;
const anchorFor = text => text.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-');

export function parseGuide(source) {
  const tokens = md.parse(source, {});
  const headings = [];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.type === 'heading_open') {
      const title = tokens[i + 1];
      const level = Number(token.tag.slice(1));
      if (token.level || (headings.length ? ![2, 3].includes(level) : level !== 1)
          || title.children.length !== 1 || title.children[0].type !== 'text') {
        throw new Error('Expected plain top-level guide headings');
      }
      const text = title.children[0].content;
      headings.push({level, title: text, anchor: anchorFor(text), tokens: []});
      i += 2;
    } else {
      if (!headings.length || !(token.type === 'inline' || blocks.test(token.type))) {
        throw new Error('Unsupported guide block: ' + token.type);
      }
      headings.at(-1).tokens.push(token);
    }
  }
  if (headings.length < 3) throw new Error('No guide content');
  return {intro: headings.shift(), headings};
}

function render(tokens, resolve, links = []) {
  for (const token of tokens) {
    for (const child of token.children ?? []) {
      if (!spans.test(child.type)) throw new Error('Unsupported guide text: ' + child.type);
      if (child.type !== 'link_open') continue;
      const href = child.attrGet('href');
      if (child.attrGet('title') !== null) throw new Error('Unsupported guide link title');
      const target = resolve(href);
      child.attrSet('href', target);
      links.push(target.slice(1));
    }
  }
  return md.renderer.render(tokens, md.options, {});
}

export function prepareLanguage({intro, headings}, map, lang, version) {
  const fragments = map.targets[lang];
  const resolve = href => map.href(lang, href);
  const toc = intro.tokens.findIndex(t => !t.level && t.type === 'bullet_list_open');
  if (toc < 3 || intro.tokens[toc - 1].type !== 'paragraph_close') {
    throw new Error('Missing linked contents');
  }
  const label = intro.tokens[toc - 2].children?.filter(t => t.type !== 'text' || t.content);
  if (label?.length !== 3 || label[0].type !== 'strong_open' || label[1].type !== 'text') {
    throw new Error('Expected a bold contents label');
  }
  const introduction = render(intro.tokens.slice(0, toc - 3), resolve);
  const words = intro.tokens.slice(0, toc - 3).flatMap(t => t.children ?? [])
    .filter(t => t.type === 'text').flatMap(t => t.content.split(/\s+/));
  if (!words.includes(version)) throw new Error('Missing guide version');
  const links = [];
  const contents = render(intro.tokens.slice(toc), resolve, links);
  const expected = headings.map(h => fragments.get(h.anchor));
  if (links.length !== expected.length || links.some((id, i) => id !== expected[i])) {
    throw new Error('Contents disagree with the guide headings');
  }
  const sections = [];
  for (const {level, title, tokens, anchor} of headings) {
    const entry = {id: fragments.get(anchor), title, html: render(tokens, resolve)};
    if (!entry.id) throw new Error('Missing permanent ID for ' + anchor);
    if (level === 2) sections.push({...entry, topics: []});
    else if (!entry.html.trim()) throw new Error('Empty guide topic');
    else sections.at(-1).topics.push(entry);
  }
  return {title: intro.title, introduction, contentsLabel: label[1].content, contents, sections};
}
