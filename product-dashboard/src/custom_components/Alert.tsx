type AlertProps = {
  messages: string[];
};

export default function Alert({ messages }: AlertProps) {
  if (messages.length === 0) return null;

  return (
    <div role="alert">
      <ul>
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    </div>
  );
}
