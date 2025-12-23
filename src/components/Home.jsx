import axios from 'axios';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newTodo, setNewTodo] = useState("");
  const [user, setUser] = useState(null);
  const navigateTo = useNavigate();

  useEffect(() => {
    const fetchTodos = async () => {
      const toastLoading = toast.loading("Loading todos..");
      try {
        setLoading(true);
        // get user details
        const currUser = await axios.get(
          "http://localhost:4003/user/detail",
          { withCredentials: true }
        );
        console.log(currUser);
        setUser(currUser.data.getUser);
        // get todos
        const response = await axios.get(
          "http://localhost:4003/todo/fetch",
          { withCredentials: true }
        );
        toast.success("Todos loaded", { id: toastLoading });
        setTodos(response.data);
        setError(null);
      } catch (error) {
        console.log(error);
        if (error?.response?.status === 401) { // if unauthorized redirect to login
          toast.error("Please login first", { id: toastLoading });
          navigateTo("/login");
        }
        else {  // else send a error mssg
          toast.error("Failed to load", { id: toastLoading });
          setError("Failed to fetch todos");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const todoStatus = async (id) => {
    const todo = todos.find((t) => t._id === id);
    try {
      const response = await axios.put(
        `http://localhost:4003/todo/update/${id}`,
        {
          ...todo,
          completed: !todo.completed,
        },
        {
          withCredentials: true,
        }
      );
      console.log(response.data.todo);
      setTodos(todos.map((t) => (t._id === id ? response.data.todo : t)));
      toast.success("Status updated");
    } catch (error) {
      setError("Failed to find todo status");
    }
  };

  const createTodo = async () => {
    if (!newTodo.trim()) return;

    try {
      const response = await axios.post(
        "http://localhost:4003/todo/create",
        { task: newTodo, completed: false },
        { withCredentials: true }
      );
      console.log(response.data.newTodo);
      setTodos([...todos, response.data]);
      toast.success("Todo created");
      setNewTodo("");
    } catch {
      setError("Failed to create todo");
    }
  };

  const todoDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:4003/todo/delete/${id}`,
        { withCredentials: true }
      );
      setTodos(todos.filter(t => t._id !== id));
      toast.success("Todo deleted");
    } catch {
      setError("Failed to delete todo");
    }
  };
  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:4003/user/logout", {
        withCredentials: true,
      });
      toast.success("User logged out successfully");
      navigateTo("/login");
      localStorage.removeItem("jwt");
    } catch (error) {
      toast.error("Error logging out");
    }
  };

  const remainingTodos = todos.filter((todo) => todo.completed === false).length;

  return (
    <div>
      <div className='p-4 w-full flex justify-end items-center gap-3'>
        {user && (
          <span className='font-semibold text-gray-700'
          >Hello , {user.username}</span>
        )}
        <button
          onClick={handleLogout}
          className='bg-red-600 text-white rounded-md px-4 py-1 hover:bg-red-700 transition-colors'>
          Logout
        </button>
      </div>
      <div className="p-20 flex justify-center">
        <div className="bg-gray-400 w-100 min-h-100 p-6 rounded-lg shadow-lg">

          <h1 className="font-bold text-xl mb-4 text-center">TODO APP</h1>

          {/* Input */}
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={newTodo}
              placeholder="Add a new todo..."
              onChange={(e) => setNewTodo(e.target.value)}
              className="bg-amber-50 flex-1 px-2 py-1 rounded"
            />
            <button
              onClick={createTodo}
              className="bg-blue-400 text-white px-3 rounded hover:bg-blue-600 transition-colors"
            >
              ADD
            </button>
          </div>

          {/* Todos */}
          <div className="space-y-2 mb-4">
            {loading ? (
              <p>Loading Todos...</p>
            ) : error ? (
              <div className="flex justify-center">
                <p className="bg-red-100 text-red-600 px-3 py-1 rounded inline-block">
                  {error}
                </p>
              </div>
            ) : (
              todos.map(todo => (
                <div
                  key={todo._id}
                  className="flex justify-between items-center bg-gray-200 px-2 py-1 rounded"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => todoStatus(todo._id)}
                    />
                    <span
                      className={todo.completed ? "line-through text-gray-500" : ""}
                    >
                      {todo.task}
                    </span>
                  </div>

                  <button
                    onClick={() => todoDelete(todo._id)}
                    className="text-red-700 font-bold hover:text-red-900 duration-200"
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>


          {/* Remaining */}
          <div className="mb-4 font-semibold text-center">
            {remainingTodos} Todos Remaining
          </div>
          {/* <div className='flex justify-center'>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white rounded-md px-4 py-1 block ">
            Logout
          </button>
        </div> */}

        </div>
      </div>
    </div>

  );
};

export default Home;
