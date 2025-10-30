import { useState } from "react";

export default function JsonInput({ onVisualize }) {
  const [text, setText] = useState();

  return (
    <div className="json-input">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={15}
      />
      <button onClick={() => onVisualize(text)}>Visualize</button>
    </div>
  );
}
