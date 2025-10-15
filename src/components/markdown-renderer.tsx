'use client';

import { cn } from "@/lib/utils";

// A simple and basic markdown to HTML renderer.
function markdownToHtml(markdown: string) {
  if (!markdown) return '';

  let html = markdown;

  // Process block elements first without touching inline elements yet
  
  // Headers (e.g., #, ##, ###)
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>');

  // Unordered lists (e.g., * item or - item)
  html = html.replace(/^\s*[-*] (.*$)/gim, '<li>$1</li>');
  // Wrap consecutive list items in <ul>
  html = html.replace(/(<li>.*<\/li>)/gs, '<ul class="ml-5 list-disc space-y-1 my-2">$1</ul>');
  // Clean up multiple ul tags
  html = html.replace(/<\/ul>\s*<ul>/g, '');


  // Ordered lists (e.g., 1. item)
  html = html.replace(/^\s*\d+\.\s(.*$)/gim, '<li>$1</li>');
  // Wrap consecutive list items in <ol>
  html = html.replace(/(<li>.*<\/li>)/gs, (match, group) => {
    // A bit of a hack to differentiate, assuming OLs are less common than ULs
    // and won't be mixed in the same block. This could be improved.
    if (match.includes('<ul class="ml-5 list-disc space-y-1 my-2">')) {
      return match;
    }
    return `<ol class="ml-5 list-decimal space-y-1 my-2">${group}</ol>`;
  });
  // Clean up multiple ol tags
  html = html.replace(/<\/ol>\s*<ol>/g, '');
  

  // Paragraphs: split by double line breaks
  html = html.split(/\n\n+/).map(p => {
    // Avoid wrapping lists, headers or existing html tags in <p>
    if (p.trim().match(/^(<h[1-3]|<ul|<ol|<li>)/)) {
      return p;
    }
    // For remaining blocks, wrap in <p> and then handle single line breaks
    return p ? `<p class="leading-relaxed">${p.replace(/\n/g, '<br />')}</p>` : '';
  }).join('');
  
  // Inline elements after block processing

  // Bold (e.g., **text**)
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>');
  
  // Italic (e.g., *text*) - less common in legal docs, but good to have
  html = html.replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');


  // Cleanup any stray <br>s at the start of a paragraph
  html = html.replace(/<p><br \/>/g, '<p>');

  return html;
}

interface MarkdownRendererProps extends React.HTMLAttributes<HTMLDivElement> {
  content: string;
}

export function MarkdownRenderer({ content, className, ...props }: MarkdownRendererProps) {
  const htmlContent = markdownToHtml(content);

  return (
    <div
      className={cn("prose prose-sm max-w-none text-foreground font-body", className)}
      dangerouslySetInnerHTML={{ __html: htmlContent }}
      {...props}
    />
  );
}
