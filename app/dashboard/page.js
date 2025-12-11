"use client"
import { useState } from "react";
import {User} from '../core/userStore';
import taskStore from "../core/tasksstore";

import { useRouter } from "next/navigation";

export default function Home() {
  const[id,setId]=useState("");
  const[Task,setTask]=useState("");
  const[date,setDate]=useState("");
   const { addTask } = taskStore();
   const { tasks} = taskStore();
    const { deleteTask } = taskStore();
    const router=useRouter();
      const email = User((state) => state.email);
    return(
        <div className=" bg-amber-500 justify-center items-center flex w-full min-h-screen">
            <div className=" w-1/2 h-[700px] border-2 shadow-lg shadow-gray-600 border-gray-200 bg-white flex flex-col  items-center   p-4 rounded-4xl   overflow-auto">
            <p className="font-bold text-5xl   text-blue-800">DashBoard</p>
            <p className="text-xl text-black mt-5">
          Logged in as: <span className="font-semibold">{email}</span>
        </p><div>
 <div className="flex flex-col text-black  border-2 border-pink-400 shadow-2xl shadow-pink-300 p-4  m-4 w-lg bg-pink-100 rounded-2xl">
        <input
        className="text-black border-2 border-gray-500 p-2 my-2 rounded-lg"
          placeholder="Id"
          type="text"
          onChange={(event) => {
            setId(event.target.value);
          }}
        />
         <input
         className="text-black border-2 border-gray-500 p-2 my-2 rounded-lg"
          placeholder="Task"
          type="text"
          onChange={(event) => {
            setTask(event.target.value);
          }}
        />
         <input
         className="text-black border-2 border-gray-500  p-2 my-2 rounded-lg"
          placeholder="Date"
          type="date"
          onChange={(event) => {
            setDate(event.target.value);
          }}
        />
        <button
        className="text-white bg-blue-500 border-amber-100 p-2 my-2 rounded-2xl hover:bg-blue-700"
          onClick={(event) => {
            console.log(id);
            console.log(Task);
            console.log(date);
            addTask({
              key: id,
              id: id,
              task: Task,
              date: date,
            });
           
          }}>
             
        
          Add Task
        </button>
        </div>
        </div>
        <p className="text-2xl font-bold text-pink-900 mt-5"><u>
          Todo List</u></p>
        <div>
      {tasks.map((task) => {
        return (
          <div className="flex flex-row text-gray-600 font-normal border-2 border-green-500 shadow-2xl shadow-green-400 p-4  m-4 w-lg bg-green-300 rounded-2xl  flex-wrap overflow-hidden justify-between">
            <div>
            <div>SI :<span className="font-semibold text-blue-900"> {task.id}</span> </div>
            <div>Task :<span className="font-extrabold text-blue-900"> {task.task }</span></div>
            <div>Added On :<span className="font-extrabold text-blue-900"> {task.date}</span></div>
            </div>
            <div>
              <button
                    className="text-white bg-red-500 px-3 py-1 rounded-xl hover:bg-red-700"
                    onClick={() => {
                      deleteTask(task.id);
                    }}
                  >
                    Delete
                  </button>
            </div>
          </div>
        );
      })}
    </div>
            </div>
        </div>
    )
}