'use client';

import { diffChars } from 'diff';
import { Fragment } from 'react';

export const DiffViewer = ({
  sourceText,
  translatedText,
}: {
  sourceText: string;
  translatedText: string;
}) => {
  const diff = diffChars(sourceText, translatedText);

  const renderDiff = () => {
    return diff.map((part, index) => {
      const style = {
        whiteSpace: 'pre-wrap',
        ...(part.added && { backgroundColor: 'rgba(0, 255, 0, 0.1)', color: '#22c55e' }),
        ...(part.removed && { backgroundColor: 'rgba(255, 0, 0, 0.1)', color: '#ef4444', textDecoration: 'line-through' }),
      };
      return (
        <span key={index} style={style}>
          {part.value}
        </span>
      );
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="border rounded-md p-4 bg-background">
        <h4 className="font-semibold mb-2 border-b pb-2">Dokumen Asli</h4>
        <div className="font-mono text-sm leading-relaxed whitespace-pre-wrap">
          {diff.map((part, index) => {
            if (part.added) return null;
            const style = {
              ...(part.removed && { backgroundColor: 'rgba(255, 0, 0, 0.1)', textDecoration: 'line-through' }),
            };
            return (
              <span key={index} style={style}>
                {part.value}
              </span>
            );
          })}
        </div>
      </div>
      <div className="border rounded-md p-4 bg-background">
        <h4 className="font-semibold mb-2 border-b pb-2">Dokumen untuk Diuji</h4>
        <div className="font-mono text-sm leading-relaxed whitespace-pre-wrap">
          {diff.map((part, index) => {
            if (part.removed) return null;
            const style = {
              ...(part.added && { backgroundColor: 'rgba(0, 255, 0, 0.1)' }),
            };
            return (
              <span key={index} style={style}>
                {part.value}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
