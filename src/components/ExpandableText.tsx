import { useState } from "react";

interface Props {
  children: string;
  maxChars?: number;
}

function ExpandableText({ children, maxChars = 10 }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Si el texto es más corto que el límite, lo muestra completo sin botón
  if (children.length <= maxChars) return <p>{children}</p>;

  // Recorta el texto si no está expandido
  const text = isExpanded ? children : children.substring(0, maxChars) + "...";

  return (
    <p>
      {text}{" "}
      <button onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? "Mostrar menos" : "Mostrar más"}
      </button>
    </p>
  );
}

export default ExpandableText;