export default function Title({ title, text, link }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2>{title}</h2>
        <p className="mt-4 mb-6 max-w-160">{text}</p>
      </div>
      <button className="secondary-btn">{link}</button>
    </div>
  );
}
