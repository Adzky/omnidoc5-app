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

  // Process lists carefully
  // Unordered lists
  html = html.replace(/^\s*([*-]) (.*$)/gim, '<ul><li>$2</li></ul>');
  // Ordered lists
  html = html.replace(/^\s*(\d+\.) (.*$)/gim, '<ol><li>$2</li></ol>');
  
  // Consolidate consecutive list items
  html = html.replace(/<\/ul>\s*<ul>/g, '');
  html = html.replace(/<\/ol>\s*<ol>/g, '');

  // Paragraphs and line breaks
  html = html.split('\n\n').map(paragraph => {
      // If the paragraph is already part of a list or is a header, leave it alone.
      if (paragraph.trim().startsWith('<ul') || paragraph.trim().startsWith('<ol') || paragraph.trim().match(/^<h[1-3]>/)) {
          return paragraph;
      }
      // Otherwise, wrap in <p> tags and replace single newlines with <br>
      return `<p>${paragraph.replace(/\n/g, '<br />')}</p>`;
  }).join('');

  // Inline elements after block processing

  // Bold (e.g., **text**)
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>');
  
  // Italic (e.g., *text*) - less common in legal docs, but good to have
  html = html.replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');

  // Clean up <p> tags around lists
  html = html.replace(/<p><(ul|ol)>/g, '<$1>');
  html = html.replace(/<\/(ul|ol)><\/p>/g, '</$1>');
  
  // Clean up extra <br>s inside lists
  html = html.replace(/<li><br \/>/g, '<li>');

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
