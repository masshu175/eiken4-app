import { Fragment, useMemo } from 'react';
import { useRuby } from '../context/RubyContext';
import { parseRubySegments } from '../utils/ruby';

interface RubyTextProps {
  text?: string;
  children?: string;
}

export function RubyText({ text, children }: RubyTextProps) {
  const { showRuby } = useRuby();
  const content = text ?? children ?? '';

  const segments = useMemo(
    () => (showRuby ? parseRubySegments(content) : null),
    [content, showRuby],
  );

  if (!showRuby || !segments) {
    return <>{content}</>;
  }

  return (
    <>
      {segments.map((seg, idx) =>
        seg.type === 'ruby' ? (
          <ruby key={idx}>
            {seg.base}
            <rt>{seg.reading}</rt>
          </ruby>
        ) : (
          <Fragment key={idx}>{seg.text}</Fragment>
        ),
      )}
    </>
  );
}
