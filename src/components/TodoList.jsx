import { useContext, useMemo, useState } from "react";
import { MyContext } from "../MyContext";
import { useStore } from "../Store";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const initialLists = ["Personal", "Work"];
const initialTags = ["Important", "Errands"];
const dateKey = (value) => value ? new Date(`${value}T00:00:00`).getTime() : 0;
const todayKey = () => { const today = new Date(); today.setHours(0, 0, 0, 0); return today.getTime(); };

export default function TodoList() {
  const { todos, setTodos } = useContext(MyContext);
  const user = useStore((state) => state.user);
  const logout = useStore((state) => state.logout);
  const navigate = useNavigate();
  const [view, setView] = useState("today");
  const [query, setQuery] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [lists, setLists] = useState(() => JSON.parse(localStorage.getItem("todo-lists") || "null") || initialLists);
  const [tags, setTags] = useState(() => JSON.parse(localStorage.getItem("todo-tags") || "null") || initialTags);
  const [addingList, setAddingList] = useState(false);
  const [listDraft, setListDraft] = useState("");
  const [addingTag, setAddingTag] = useState(false);
  const [tagDraft, setTagDraft] = useState("");
  const [subtaskDraft, setSubtaskDraft] = useState("");

  const normalized = useMemo(() => todos.map((task, index) => ({
    ...task,
    id: task.id || `legacy-${index}-${task.text}`,
    text: task.text || "Untitled task",
    list: task.list || "Personal",
    description: task.description || "",
    dueDate: task.dueDate || "",
    tags: Array.isArray(task.tags) ? task.tags : [],
    subtasks: Array.isArray(task.subtasks) ? task.subtasks : [],
  })), [todos]);

  const chosen = normalized.find((task) => task.id === selectedId) || null;
  const counts = {
    today: normalized.filter((task) => !task.done && (!task.dueDate || dateKey(task.dueDate) === todayKey())).length,
    upcoming: normalized.filter((task) => !task.done && task.dueDate && dateKey(task.dueDate) > todayKey()).length,
  };

  const visibleTasks = normalized.filter((task) => {
    const matchesSearch = `${task.text} ${task.description} ${task.list} ${task.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase());
    if (!matchesSearch) return false;
    if (view === "today") return !task.done && (!task.dueDate || dateKey(task.dueDate) === todayKey());
    if (view === "upcoming") return !task.done && task.dueDate && dateKey(task.dueDate) > todayKey();
    if (view.startsWith("list:")) return task.list === view.slice(5);
    if (view.startsWith("tag:")) return task.tags.includes(view.slice(4));
    return true;
  });

  function commit(updated) {
    setTodos(updated);
  }

  function addTask(event) {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const task = { id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`, text: title, done: false, list: "Personal", description: "", dueDate: "", tags: [], subtasks: [] };
    commit([...normalized, task]);
    setNewTitle("");
    setSelectedId(task.id);
    toast.success("Task added");
  }

  function updateTask(id, changes) {
    commit(normalized.map((task) => task.id === id ? { ...task, ...changes } : task));
  }

  function toggleDone(id) {
    const task = normalized.find((item) => item.id === id);
    updateTask(id, { done: !task.done });
    toast.info(task.done ? "Task reopened" : "Task completed");
  }

  function deleteTask(id) {
    commit(normalized.filter((task) => task.id !== id));
    setSelectedId(null);
    toast.info("Task deleted");
  }

  function addList(event) {
    event.preventDefault();
    const value = listDraft.trim();
    if (!value) return;
    if (lists.some((item) => item.toLowerCase() === value.toLowerCase())) return toast.error("That list already exists");
    const next = [...lists, value]; setLists(next); localStorage.setItem("todo-lists", JSON.stringify(next));
    setListDraft(""); setAddingList(false); setView(`list:${value}`);
  }

  function addTag(event) {
    event.preventDefault();
    const value = tagDraft.trim();
    if (!value) return;
    if (tags.some((item) => item.toLowerCase() === value.toLowerCase())) return toast.error("That tag already exists");
    const next = [...tags, value]; setTags(next); localStorage.setItem("todo-tags", JSON.stringify(next));
    setTagDraft(""); setAddingTag(false);
  }

  function addSubtask(event) {
    event.preventDefault();
    const title = subtaskDraft.trim();
    if (!title || !chosen) return;
    updateTask(chosen.id, { subtasks: [...chosen.subtasks, { id: `${Date.now()}-${Math.random()}`, text: title, done: false }] });
    setSubtaskDraft("");
  }

  const title = view === "today" ? "Today" : view === "upcoming" ? "Upcoming" : view.startsWith("list:") ? view.slice(5) : view.startsWith("tag:") ? `# ${view.slice(4)}` : "All tasks";

  return <main className="task-workspace">
    <aside className="task-sidebar">
      <div className="task-sidebar-heading"><strong>Menu</strong><span className="sidebar-menu-mark">☰</span></div>
      <label className="task-search"><span>⌕</span><input aria-label="Search tasks" placeholder="Search tasks" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <span className="sidebar-label">TASKS</span>
      <button className={`sidebar-link ${view === "upcoming" ? "selected" : ""}`} onClick={() => setView("upcoming")}><span>»</span> Upcoming <small>{counts.upcoming}</small></button>
      <button className={`sidebar-link ${view === "today" ? "selected" : ""}`} onClick={() => setView("today")}><span>☷</span> Today <small>{counts.today}</small></button>
      <span className="sidebar-label list-label">LISTS</span>
      {lists.map((list, index) => <button key={list} className={`sidebar-link ${view === `list:${list}` ? "selected" : ""}`} onClick={() => setView(`list:${list}`)}><i className={`list-color color-${index % 4}`} />{list}<small>{normalized.filter((task) => task.list === list && !task.done).length}</small></button>)}
      {addingList ? <form className="sidebar-add-form" onSubmit={addList}><input autoFocus aria-label="New list name" placeholder="List name" value={listDraft} onChange={(event) => setListDraft(event.target.value)} /><button aria-label="Save list">✓</button><button type="button" aria-label="Cancel" onClick={() => setAddingList(false)}>×</button></form> : <button className="sidebar-link add-sidebar-item" onClick={() => setAddingList(true)}><span>＋</span> Add new list</button>}
      <span className="sidebar-label tags-label">TAGS</span>
      <div className="sidebar-tags">{tags.map((tag, index) => <button key={tag} className={`tag-chip tag-${index % 4} ${view === `tag:${tag}` ? "tag-active" : ""}`} onClick={() => setView(view === `tag:${tag}` ? "today" : `tag:${tag}`)}># {tag}</button>)}</div>
      {addingTag ? <form className="sidebar-add-form" onSubmit={addTag}><input autoFocus aria-label="New tag name" placeholder="Tag name" value={tagDraft} onChange={(event) => setTagDraft(event.target.value)} /><button aria-label="Save tag">✓</button><button type="button" aria-label="Cancel" onClick={() => setAddingTag(false)}>×</button></form> : <button className="sidebar-link add-sidebar-item" onClick={() => setAddingTag(true)}><span>＋</span> Add tag</button>}
      <div className="sidebar-bottom"><span className="sidebar-user">{user?.slice(0, 1).toUpperCase()}</span><span>{user}</span><button onClick={() => { logout(); navigate("/login"); }}>Sign out</button></div>
    </aside>

    <section className="task-list-panel">
      <header className="task-list-heading"><div><h1>{title}</h1><span className="task-count">{visibleTasks.length}</span></div></header>
      <form className="task-create-form" onSubmit={addTask}><span>＋</span><input aria-label="New task" placeholder="Add a new task" value={newTitle} onChange={(event) => setNewTitle(event.target.value)} /><button type="submit" disabled={!newTitle.trim()}>Add</button></form>
      <div className="task-list-items">{visibleTasks.length === 0 ? <div className="task-empty"><span>✳</span><strong>{query ? "No matching tasks" : "Nothing on the list"}</strong><p>{query ? "Try another search." : "Add a task above and it will show up here."}</p></div> : visibleTasks.map((task) => <div key={task.id} className={`task-row ${selectedId === task.id ? "task-row-active" : ""}`}>
        <button className={`task-check-button ${task.done ? "is-done" : ""}`} aria-label={task.done ? `Reopen ${task.text}` : `Complete ${task.text}`} onClick={() => toggleDone(task.id)}>{task.done ? "✓" : ""}</button>
        <button className={`task-row-open ${task.done ? "task-done-text" : ""}`} onClick={() => setSelectedId(task.id)}><span>{task.text}</span><small>{task.dueDate ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : task.list}</small></button>
        <span className="task-row-chevron">›</span>
      </div>)}</div>
      <div className="task-list-footer">{visibleTasks.filter((task) => task.done).length} completed <button onClick={() => setView("all")}>View all tasks</button></div>
    </section>

    <aside className="task-detail-panel">
      {chosen ? <>
        <div className="task-detail-content">
          <label className="detail-field-label" htmlFor="task-title">TASK</label>
          <input id="task-title" className="detail-title-input" value={chosen.text} onChange={(event) => updateTask(chosen.id, { text: event.target.value })} />
          <label className="detail-field-label description-label" htmlFor="task-description">DESCRIPTION</label>
          <textarea id="task-description" className="detail-description" placeholder="Add a description…" value={chosen.description} onChange={(event) => updateTask(chosen.id, { description: event.target.value })} />
          <div className="detail-options">
            <label>List<select value={chosen.list} onChange={(event) => updateTask(chosen.id, { list: event.target.value })}>{lists.map((list) => <option key={list}>{list}</option>)}</select></label>
            <label>Due date<input type="date" value={chosen.dueDate} onChange={(event) => updateTask(chosen.id, { dueDate: event.target.value })} /></label>
            <div className="detail-tags"><span>Tags</span><div>{chosen.tags.map((tag) => <button key={tag} className="tag-chip tag-0" onClick={() => updateTask(chosen.id, { tags: chosen.tags.filter((item) => item !== tag) })}>{tag} ×</button>)}<select aria-label="Add a tag" value="" onChange={(event) => event.target.value && updateTask(chosen.id, { tags: [...chosen.tags, event.target.value] })}><option value="">＋ Add tag</option>{tags.filter((tag) => !chosen.tags.includes(tag)).map((tag) => <option key={tag}>{tag}</option>)}</select></div></div>
          </div>
          <section className="subtasks-section"><h2>Subtasks <span>{chosen.subtasks.filter((item) => item.done).length}/{chosen.subtasks.length}</span></h2><form onSubmit={addSubtask}><span>＋</span><input aria-label="New subtask" placeholder="Add a subtask" value={subtaskDraft} onChange={(event) => setSubtaskDraft(event.target.value)} /><button disabled={!subtaskDraft.trim()}>Add</button></form>{chosen.subtasks.map((subtask) => <label key={subtask.id} className="subtask-row"><input type="checkbox" checked={subtask.done} onChange={() => updateTask(chosen.id, { subtasks: chosen.subtasks.map((item) => item.id === subtask.id ? { ...item, done: !item.done } : item) })} /><span className={subtask.done ? "subtask-done" : ""}>{subtask.text}</span><button type="button" aria-label={`Delete ${subtask.text}`} onClick={() => updateTask(chosen.id, { subtasks: chosen.subtasks.filter((item) => item.id !== subtask.id) })}>×</button></label>)}</section>
        </div>
        <footer className="task-detail-actions"><button className="delete-task-button" onClick={() => deleteTask(chosen.id)}>Delete task</button><button className="save-task-button" onClick={() => setSelectedId(null)}>Close details</button></footer>
      </> : <div className="task-detail-empty"><span>←</span><strong>Select a task</strong><p>Choose a task from the list to see its details.</p></div>}
    </aside>
  </main>;
}
