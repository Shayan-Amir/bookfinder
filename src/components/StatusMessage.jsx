function StatusMessage({ message, type }) {
  const className = type === "error" ? "status-message error" : "status-message";

  return <p className={className}>{message}</p>;
}

export default StatusMessage;
