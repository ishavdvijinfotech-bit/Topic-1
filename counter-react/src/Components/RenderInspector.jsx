import { useState, useRef } from "react";

function Child({ name, childKey }) {
  const renderCount = useRef(0);
  renderCount.current++;

  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>{name}</h3>
      <p>Render Count: {renderCount.current}</p>
      <p>Child State: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Update This Child
      </button>
      </div>
  );
}

function RenderInspector() {
  const parentRenderCount = useRef(0);

  const [parentCount, setParentCount] = useState(0);
  const [childKey, setChildKey] = useState(0);

  parentRenderCount.current++;

  return (
    <div>
      <h1>React Render Inspector</h1>
      <h2>Parent Component</h2>
      <p>Parent Render Count: {parentRenderCount.current}</p>
      <p>Parent State: {parentCount}</p>
      <button onClick={() => setParentCount(parentCount + 1)}>
        Update Parent
      </button>
      <p>
        Parent re-rendered because its state changed.
        All three children also render again.
      </p>
      <hr />
      <h2>Child Components</h2>
      <Child name="Child A" childKey="A" />
      <Child name="Child B" childKey="B" />
      <Child name="Child C" childKey={childKey} />
      <hr />
      <button onClick={() => setChildKey(childKey + 1)}>
        Change Child C Key
      </button>
    </div>
  );
}

export default RenderInspector;
