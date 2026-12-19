type AlertProps = {
  messages: string[];
};

export default function Alert({ messages }: AlertProps) {
  if (messages.length === 0) return null;

  return (
    <div
      role="alert"
      className="rounded-sm border border-red-700 bg-red-50 px-4 py-3 text-red-900 dark:border-red-400 dark:bg-red-950 dark:text-red-100"
    >
      <ul className="space-y-1">
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    </div>
  );
}
