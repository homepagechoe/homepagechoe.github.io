// Shown where a data file is still empty, so unfinished sections are obvious.
export default function Pending({ file, what }: { file: string; what: string }) {
  return (
    <div className="pending">
      <p>
        <strong>{what}</strong> will be migrated from the current site.
      </p>
      <p className="pending-file">
        Source: <code>{file}</code>
      </p>
    </div>
  );
}
