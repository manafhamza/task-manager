import { useState } from "react";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners
} from "@dnd-kit/core";

import { useDroppable } from "@dnd-kit/core";
 
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

const initialTasks = [
  { id: "1", title: "Design login page", column: "backlog" },
  { id: "2", title: "Create DB schema", column: "backlog" },
  { id: "3", title: "Build auth API", column: "new" },
  { id: "4", title: "Dashboard UI", column: "progress" },
  { id: "5", title: "Code review module", column: "review" },
  { id: "7", title: "Project setup", column: "done" },
  { id: "8", title: "Project setup", column: "done" },
  { id: "9", title: "Project setup", column: "done" }
];

const columns = [
  { id: "backlog", title: "Backlog" },
  { id: "new", title: "New" },
  { id: "active", title: "Active" },
  { id: "progress", title: "In Progress" },
  { id: "review", title: "Under Review" },
  { id: "done", title: "Done" }
];

export default function TaskGrid() {
  const [tasks, setTasks] = useState(initialTasks);
  const sensors = useSensors(useSensor(PointerSensor));

  const getTasksByColumn = (columnId) =>
    tasks.filter((task) => task.column === columnId);

  function handleDragOver(event) {
  const { active, over } = event;
  if (!over) return;

  const activeId = active.id;
  const overId = over.id;

  const activeTask = tasks.find((t) => t.id === activeId);
  if (!activeTask) return;

  // If hovering over a column
  const overColumn = columns.find((col) => col.id === overId);
  if (overColumn) {
    if (activeTask.column === overColumn.id) return; // ✅ prevents loop

    setTasks((prev) =>
      prev.map((task) =>
        task.id === activeId
          ? { ...task, column: overColumn.id }
          : task
      )
    );
    return;
  }

  // If hovering over another task
  const overTask = tasks.find((t) => t.id === overId);
  if (!overTask) return;

  if (activeTask.column !== overTask.column) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === activeId
          ? { ...task, column: overTask.column }
          : task
      )
    );
  }
}

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const activeIndex = tasks.findIndex((t) => t.id === activeId);
    const overIndex = tasks.findIndex((t) => t.id === overId);

    if (activeIndex !== overIndex && overIndex !== -1) {
      setTasks((items) => arrayMove(items, activeIndex, overIndex));
    }
  }

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="text-lg font-semibold mb-4">
        Task Board
      </h2>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-2">

          {columns.map((column) => (
            <Column
                key={column.id}
                column={column}
                tasks={getTasksByColumn(column.id)}
                // onAddTask={addTask}
            />
            ))}

        </div>
      </DndContext>
    </div>
  );
}

function Column({ column, tasks }) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id
  });

  return (
    <div
      ref={setNodeRef}
      className={`min-w-[260px] rounded-lg p-3 transition
        ${isOver ? "bg-blue-50" : "bg-gray-50"}`}
    >
      <h3 className="font-semibold text-sm mb-3">
        {column.title}
      </h3>

      {/* Draggable tasks */}
      <SortableContext
        items={tasks.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-3 min-h-[80px]">
          {tasks.length === 0 && (
            <div className="text-xs text-gray-400 text-center py-4">
              {/* Drop task here */}
            </div>
          )}

          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </SortableContext>

      {/* FIXED add button — not draggable */}
      {/* <button
        onClick={() => onAddTask(column.id)}
        className="mt-3 w-full flex items-center justify-center gap-2
                   text-sm text-gray-500 hover:text-gray-700
                   border border-dashed rounded-lg py-2
                   hover:bg-white transition"
      >
        <span className="text-lg leading-none">＋</span>
        Add Task
      </button> */}
    </div>
  );
}

function TaskCard({ task }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white p-3 rounded-lg shadow-sm border cursor-grab active:cursor-grabbing"
    >
      {task.title}
    </div>
  );
}

// function addTask(columnId) {
//   const title = prompt("Task title");
//   if (!title) return;

//   const newTask = {
//     id: Date.now().toString(),
//     title,
//     column: columnId
//   };

//   setTasks((prev) => [...prev, newTask]);
// }