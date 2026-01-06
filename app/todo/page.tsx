"use client";
import { useState,useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

type Todo = {
    id: string;
  text: string;
  completed: boolean;
};

export default function TodoPage() {
  const [tasks, setTasks] = useState<Todo[]>([]);
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(true)
  const router = useRouter();
  const fetchTasks = async () => {
  const { data, error } = await supabase
    .from("task")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching tasks:", error);
    return;
  }

  setTasks(data);
};
const addTask = async () => {
  if (!task.trim()) return;

  const { error } = await supabase
    .from("task")
    .insert([{ text: task }]);

  if (error) {
    console.error("Error adding task:", error);
    return;
  }

  setTask("");
  fetchTasks();
};
const deleteTask = async (id: string) => {
  const { error } = await supabase
    .from("task")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting task:", error);
    return;
  }

  fetchTasks();
};
const toggleTask = async (id: string, completed: boolean) => {
  const { error } = await supabase
    .from("task")
    .update({ completed: !completed })
    .eq("id", id);

  if (error) {
    console.error("Error updating task:", error);
    return;
  }

  fetchTasks(); 
};


  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        router.push("/login");
      } else {
        setLoading(false);
        fetchTasks();
      }
    };

    checkSession();
  }, [router]);
  if (loading) {
    return <p>Checking session...</p>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 to-purple-800">
      <div className="bg-white p-6 rounded-2xl max-w-md w-full shadow-xl">
        
        {/* TITLE */}
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          To-Do List 📝
        </h1>

        {/* INPUT + ADD BUTTON */}
        <div className="relative">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            type="text"
            placeholder="Add your task"
            className="w-full py-3 pl-6 pr-28 rounded-full bg-gray-100 outline-none text-gray-700"
          />

          <button
            onClick={addTask}
            className="absolute right-1 top-1 bottom-1 px-6 rounded-full bg-orange-500 text-white hover:bg-orange-600"
          >
            Add
          </button>
        </div>

        {/* TODO LIST */}
        <div className="mt-6 space-y-3">
          {tasks.map((t, index) => (
            <div
              key={index}
              className="flex items-center justify-between"
            >
              {/* LEFT: CHECK + TEXT */}
              <div className="flex items-center gap-3">
                <span
                //   onClick={() => {
                //     setTasks(
                //       tasks.map((item, i) =>
                //         i === index
                //           ? { ...item, completed: !item.completed }
                //           : item
                //       )
                //     );
                //   }}
                onClick={()=>toggleTask(t.id,t.completed)}
                  className={`w-5 h-5 rounded-full border flex items-center justify-center cursor-pointer
                    ${
                      t.completed
                        ? "bg-orange-500 border-orange-500 text-white"
                        : "border-gray-300"
                    }`}
                >
                  {t.completed && "✓"}
                </span>

                <span
                  className={`text-gray-800 ${
                    t.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {t.text}
                </span>
              </div>

              {/* DELETE */}
              <button
                onClick={() => deleteTask(t.id)}
                className="text-gray-400 hover:text-red-500 text-xl"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        {/* LOGOUT */}
        <button
        type="submit"
        onClick={async () => {
          await supabase.auth.signOut();
          router.push("/");
        }}
        className="bg-black text-white rounded-full w-full mt-8 py-4 hover:bg-gray-800">
          Log Out
        </button>
      </div>
    </div>
  );
}
