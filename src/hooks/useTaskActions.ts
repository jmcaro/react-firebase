import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire";
import {collection, query, where, doc, addDoc, updateDoc, deleteDoc} from "firebase/firestore"
import type { Task } from "@/schemas/task.schemas";

export const useTaskActions = () => {
  const {data: user} = useUser();
  //console.log(user);
  if (!user) {
    throw new Error ("Usuario no autenticado");
  }
  
  const db = useFirestore();
  const taskCollectionRef = collection(db, "task");

  const taskQuery = query(
    taskCollectionRef,
    where("userId", "==", user!.uid)
  );

  const { status, data: tasks} = useFirestoreCollectionData(taskQuery,{
    idField: "id",
    suspense: true,
  });

//CREATE
const createTask = async (data:{tittle: string, description?: string})=>{
  const newTask = {
    ...data,
    completed: false,
    userId:user!.uid,
  }
  return await addDoc(taskCollectionRef, newTask);
};

//DELETE

const deleteTask = async (taskId:string)=>{
  const taskDoc = doc(db,"task",taskId)
  return await deleteDoc(taskDoc);
}

// Toggle task completion

const toggleTaskCompletion = async(taskId:string)=>{
  const task = tasks.find((task)=> task.id === taskId);
  const taskDoc = doc(db,"task",taskId);
  if (!task) {
    throw new Error("Tarea no encontrada");
  }
  await updateDoc(taskDoc, {
    completed: !task.completed
  })
}

  return {
    tasks: tasks as Task[],
    isLoading: status === "loading",
    createTask,
    deleteTask,
    toggleTaskCompletion,
  }
}