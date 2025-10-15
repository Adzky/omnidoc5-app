'use client';

import { cn } from "@/lib/utils";

// A simple and basic markdown to HTML renderer.
function markdownToHtml(markdown: string) {
  if (!markdown) return '';

  let html = markdown;

  // Headers (e.g., #, ##, ###)
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>');

  // Bold (e.g., **text**)
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>');

  // Italic (e.g., *text*) - less common in legal docs, but good to have
  // Using a more specific regex to avoid conflict with list items
  html = html.replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');
  
  // Unordered lists (e.g., * item or - item)
  html = html.replace(/^\s*[-*] (.*$)/gim, '<li class="ml-4 list-disc">$1</li>');
  html = html.replace(/<\/li>\n<li/g, '</li><li'); // Handle multiple list items
  html = html.replace(/(<li.*<\/li>)/gs, '<ul class="space-y-1 my-2">$1</ul>');
  // Clean up extra ul tags
  html = html.replace(/<\/ul>\n<ul>/g, '');


  // Ordered lists (e.g., 1. item)
  html = html.replace(/^\s*\d+\.\s(.*$)/gim, '<li class="ml-4 list-decimal">$1</li>');
  html = html.replace(/(<li.*<\/li>)/gs, (match, group) => {
    if (group.includes('list-decimal')) {
       return `<ol class="space-y-1 my-2">${group}</ol>`;
    }
    return match;
  });
   // Clean up extra ol tags
  html = html.replace(/<\/ol>\n<ol>/g, '');


  // Paragraphs (surround text blocks with <p>)
  html = html.split(/\n\n+/).map(p => {
    // Avoid wrapping lists, headers or existing html tags in <p>
    if (p.trim().match(/^(<h[1-3]|<ul|<ol|<li>)/)) {
      return p;
    }
    return p.trim() ? `<p class="leading-relaxed">${p.trim()}</p>` : '';
  }).join('');

  // Line breaks
  html = html.replace(/\n/g, '<br />');
  html = html.replace(/<p><br \/><\/p>/g, ''); // remove empty paragraphs from line breaks
  html = html.replace(/(<br \/>){2,}/g, '<br /><br />'); // Max 2 line breaks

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
