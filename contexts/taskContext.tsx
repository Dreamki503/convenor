// import { firestore } from "@/config/firebase";
// import { TaskContextType, TaskType } from "@/types";
// import { addDoc, collection, serverTimestamp } from "firebase/firestore";
// import { createContext, useContext, useState } from "react";

// const TaskContext = createContext<TaskContextType | null>(null);

// export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({
//   children,
// }) => {
//   const [tasks, setTasks] = useState<TaskType[]>([]);

//   const addTaskToSpace = async (
//     spaceId: string,
//     taskTitle: string,
//     description: string,
//     createdBy: string,
//     assignedTo: string,
//     status: string = "pending"
//   ) => {
//     try {
//       const tasksRef = collection(firestore, "spaces", spaceId, "tasks");
//       await addDoc(tasksRef, {
//         title: taskTitle,
//         description: description,
//         createdBy: createdBy,
//         assignedTo: assignedTo,
//         status: status,
//         createdAt: serverTimestamp(),
//       });
//       return { success: false, msg: "task created successfully" };
//     } catch (error) {
//       return { success: false, msg: (error as Error).message };
//     }
//   };

//   const contextValue: TaskContextType = {
//     tasks,
//     addTaskToSpace,
//   };

//   return (
//     <TaskContext.Provider value={contextValue}>{children}</TaskContext.Provider>
//   );
// };

// export const useTask = (): TaskContextType => {
//   const context = useContext(TaskContext);
//   if (!context) {
//     throw new Error("useTask must be wrapped inside SpaceProvider");
//   }
//   return context;
// };
