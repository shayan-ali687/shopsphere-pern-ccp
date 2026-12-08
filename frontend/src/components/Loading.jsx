export default function Loading({ message = "Loading..." }) {
  return (
    <div className="loading-box" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}
