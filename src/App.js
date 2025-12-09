import React, { useState, useTransition } from 'react';
import './App.css';

// ═══════════════════════════════════════════════════════════════
// DEMO 1: useState - Basic State Management
// ═══════════════════════════════════════════════════════════════
function UseStateDemo() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setTodos([...todos, { id: Date.now(), text: inputValue }]);
      setInputValue('');
    }
  };

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="demo-card card-orange">
      <div className="card-glow"></div>
      <div className="card-header">
        <div className="badge badge-orange">useState</div>
        <h2>Basic State Management</h2>
        <span className="version-tag">React 16.8+</span>
      </div>

      <div className="card-body">
        <p className="description">
          The fundamental hook for managing <strong>synchronous local state</strong>. 
          Updates happen immediately and trigger re-renders.
        </p>

        {/* Counter Demo */}
        <div className="demo-box">
          <h3>🔢 Counter</h3>
          <div className="counter-wrap">
            <button className="counter-btn" onClick={() => setCount(c => c - 1)}>−</button>
            <div className="counter-value">{count}</div>
            <button className="counter-btn" onClick={() => setCount(c => c + 1)}>+</button>
          </div>
        </div>

        {/* Todo Demo */}
        <div className="demo-box">
          <h3>📝 Todo List</h3>
          <form onSubmit={addTodo} className="todo-form">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Add a task..."
              className="todo-input"
            />
            <button type="submit" className="todo-btn">Add</button>
          </form>
          <ul className="todo-list">
            {todos.map((todo, i) => (
              <li key={todo.id} className="todo-item" style={{ animationDelay: `${i * 0.1}s` }}>
                <span>{todo.text}</span>
                <button onClick={() => removeTodo(todo.id)} className="delete-btn">×</button>
              </li>
            ))}
          </ul>
        </div>

        {/* Code Example */}
        <div className="code-section">
          <h4>💻 Code Example</h4>
          <pre className="code-block">
{`const [count, setCount] = useState(0);
const [todos, setTodos] = useState([]);

// Synchronous updates
setCount(count + 1);
setTodos([...todos, newTodo]);`}
          </pre>
        </div>

        {/* Key Features */}
        <div className="features">
          <div className="feature">✓ Synchronous updates</div>
          <div className="feature">✓ Simple API</div>
          <div className="feature">✓ Client-side only</div>
          <div className="feature">✗ No async handling</div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// DEMO 2: useFormState - Server Action Forms (React 18)
// ═══════════════════════════════════════════════════════════════
function UseFormStateDemo() {
  // Simulating useFormState behavior
  // In real React 18 with Server Components: import { useFormState } from 'react-dom'
  const [formState, setFormState] = useState({
    status: 'idle',
    message: '',
    data: null
  });
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    startTransition(async () => {
      setFormState({ status: 'loading', message: 'Subscribing...', data: null });
      
      // Simulate server action delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const email = formData.get('email');
      if (email && email.includes('@')) {
        setFormState({
          status: 'success',
          message: `✅ Subscribed: ${email}`,
          data: { email }
        });
        e.target.reset();
      } else {
        setFormState({
          status: 'error',
          message: '❌ Please enter a valid email',
          data: null
        });
      }
    });
  };

  return (
    <div className="demo-card card-purple">
      <div className="card-glow"></div>
      <div className="card-header">
        <div className="badge badge-purple">useFormState</div>
        <div className="deprecated-tag">⚠️ Deprecated</div>
        <h2>Server Action Forms</h2>
        <span className="version-tag">React 18</span>
      </div>

      <div className="card-body">
        <p className="description">
          Designed for <strong>Server Actions</strong> in React 18. 
          Returns form state from server responses. Now replaced by useActionState.
        </p>

        {/* Newsletter Demo */}
        <div className="demo-box">
          <h3>📧 Newsletter Signup</h3>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              name="email"
              placeholder="Enter your email..."
              className="newsletter-input"
              disabled={isPending}
            />
            <button type="submit" className="newsletter-btn" disabled={isPending}>
              {isPending ? <span className="spinner"></span> : 'Subscribe'}
            </button>
          </form>
          
          {formState.message && (
            <div className={`form-message ${formState.status}`}>
              {formState.message}
            </div>
          )}
        </div>

        {/* Code Example */}
        <div className="code-section">
          <h4>💻 Code Example</h4>
          <pre className="code-block">
{`// React 18 (react-dom)
import { useFormState } from 'react-dom';

async function serverAction(prevState, formData) {
  // Server-side validation
  return { message: 'Success!' };
}

const [state, formAction] = useFormState(
  serverAction,
  { message: '' }
);

<form action={formAction}>...</form>`}
          </pre>
        </div>

        {/* Key Features */}
        <div className="features">
          <div className="feature">✓ Server Actions</div>
          <div className="feature">✓ Progressive enhancement</div>
          <div className="feature">✗ No isPending return</div>
          <div className="feature">⚠️ Being deprecated</div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// DEMO 3: useActionState - Modern Async State (React 19)
// ═══════════════════════════════════════════════════════════════
function UseActionStateDemo() {
  // Simulating useActionState behavior
  // In React 19: import { useActionState } from 'react'
  const [state, setState] = useState({
    items: [],
    error: null,
    lastAction: null
  });
  const [isPending, startTransition] = useTransition();

  const handleAction = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const item = formData.get('item');

    startTransition(async () => {
      // Simulate async action
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (!item || item.trim() === '') {
        setState(prev => ({
          ...prev,
          error: 'Item cannot be empty!',
          lastAction: 'error'
        }));
        return;
      }

      setState(prev => ({
        items: [...prev.items, { id: Date.now(), name: item, timestamp: new Date().toLocaleTimeString() }],
        error: null,
        lastAction: 'added'
      }));
      e.target.reset();
    });
  };

  const removeItem = (id) => {
    setState(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id),
      lastAction: 'removed'
    }));
  };

  return (
    <div className="demo-card card-cyan">
      <div className="card-glow"></div>
      <div className="card-header">
        <div className="badge badge-cyan">useActionState</div>
        <div className="new-tag">✨ NEW</div>
        <h2>Async State Actions</h2>
        <span className="version-tag">React 19+</span>
      </div>

      <div className="card-body">
        <p className="description">
          The <strong>modern replacement</strong> for useFormState. 
          Returns state, action function, AND isPending - all in one hook!
        </p>

        {/* Inventory Demo */}
        <div className="demo-box">
          <h3>📦 Inventory Manager</h3>
          <form onSubmit={handleAction} className="inventory-form">
            <input
              type="text"
              name="item"
              placeholder="Add inventory item..."
              className="inventory-input"
              disabled={isPending}
            />
            <button type="submit" className="inventory-btn" disabled={isPending}>
              {isPending ? <span className="spinner"></span> : 'Add Item'}
            </button>
          </form>

          {state.error && (
            <div className="form-message error">{state.error}</div>
          )}

          {state.lastAction === 'added' && !isPending && (
            <div className="form-message success animate-pop">✅ Item added!</div>
          )}

          <div className="inventory-list">
            {state.items.map((item, i) => (
              <div key={item.id} className="inventory-item" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-time">{item.timestamp}</span>
                </div>
                <button onClick={() => removeItem(item.id)} className="remove-btn">🗑️</button>
              </div>
            ))}
          </div>
        </div>

        {/* Code Example */}
        <div className="code-section">
          <h4>💻 Code Example</h4>
          <pre className="code-block">
{`// React 19
import { useActionState } from 'react';

async function addItem(prevState, formData) {
  await saveToServer(formData);
  return { items: [...prevState.items, newItem] };
}

const [state, formAction, isPending] = useActionState(
  addItem,
  { items: [] }
);

// isPending is built-in! 🎉
<form action={formAction}>
  <button disabled={isPending}>
    {isPending ? 'Adding...' : 'Add'}
  </button>
</form>`}
          </pre>
        </div>

        {/* Key Features */}
        <div className="features">
          <div className="feature highlight">✓ Built-in isPending</div>
          <div className="feature highlight">✓ Previous state access</div>
          <div className="feature">✓ Form action prop</div>
          <div className="feature">✓ Progressive enhancement</div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// Comparison Table
// ═══════════════════════════════════════════════════════════════
function ComparisonTable() {
  const comparisons = [
    { feature: 'React Version', useState: '16.8+', useFormState: '18.x', useActionState: '19+' },
    { feature: 'Import From', useState: 'react', useFormState: 'react-dom', useActionState: 'react' },
    { feature: 'Async Support', useState: '❌', useFormState: '✅', useActionState: '✅' },
    { feature: 'isPending Built-in', useState: '❌', useFormState: '❌', useActionState: '✅' },
    { feature: 'Previous State', useState: 'Callback', useFormState: '❌', useActionState: '✅ In action' },
    { feature: 'Form Integration', useState: 'onChange', useFormState: 'action', useActionState: 'action' },
    { feature: 'Server Components', useState: '❌', useFormState: '✅', useActionState: '✅' },
    { feature: 'Status', useState: '✅ Active', useFormState: '⚠️ Deprecated', useActionState: '🚀 Recommended' },
  ];

  return (
    <div className="comparison-section">
      <h2 className="section-title">
        <span className="title-icon">📊</span>
        Side-by-Side Comparison
      </h2>
      
      <div className="table-container">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th className="col-orange">useState</th>
              <th className="col-purple">useFormState</th>
              <th className="col-cyan">useActionState</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((row, i) => (
              <tr key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                <td className="feature-name">{row.feature}</td>
                <td>{row.useState}</td>
                <td>{row.useFormState}</td>
                <td className="highlight-cell">{row.useActionState}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// Main App
// ═══════════════════════════════════════════════════════════════
function App() {
  return (
    <div className="app">
      {/* Animated Background */}
      <div className="bg-animation">
        <div className="bg-shape bg-1"></div>
        <div className="bg-shape bg-2"></div>
        <div className="bg-shape bg-3"></div>
        <div className="grid-overlay"></div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="logo">⚛️</div>
        <h1 className="main-title">React State Hooks</h1>
        <p className="main-subtitle">Understanding the Evolution</p>
        <div className="hook-pills">
          <span className="pill pill-orange">useState</span>
          <span className="arrow">→</span>
          <span className="pill pill-purple">useFormState</span>
          <span className="arrow">→</span>
          <span className="pill pill-cyan">useActionState</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        <div className="cards-grid">
          <UseStateDemo />
          <UseFormStateDemo />
          <UseActionStateDemo />
        </div>

        <ComparisonTable />
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Built with React • Understanding Hooks Evolution 🚀</p>
      </footer>
    </div>
  );
}

export default App;

