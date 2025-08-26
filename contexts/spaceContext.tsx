// import { firestore } from "@/config/firebase";
// import { SpaceContextType, SpaceType } from "@/types";
// import { useRouter } from "expo-router";
// import { getAuth } from "firebase/auth";
// import {
//   arrayUnion,
//   collection,
//   deleteDoc,
//   doc,
//   getDoc,
//   getDocs,
//   onSnapshot,
//   query,
//   setDoc,
//   updateDoc,
//   where,
// } from "firebase/firestore";
// import { createContext, useContext, useState } from "react";

// // initialize the context
// const SpaceContext = createContext<SpaceContextType | null>(null);

// // Firestore reference to 'spaces'
// const spacesRef = collection(firestore, "spaces");

// export const SpaceProvider: React.FC<{ children: React.ReactNode }> = ({
//   children,
// }) => {
//   const [spaces, setSpaces] = useState<SpaceType[]>([]);
//   const router = useRouter();

//   const generateUniqueRefCode = async (): Promise<string> => {
//     let refCode: string;
//     let exists = true;

//     while (exists) {
//       // Generate a random 6-digit code
//       refCode = Math.floor(100000 + Math.random() * 900000).toString();

//       // Check if it already exists in Firestore
//       const q = query(spacesRef, where("refCode", "==", refCode));
//       const snapshot = await getDocs(q);

//       exists = !snapshot.empty; // If snapshot not empty, code exists
//     }

//     return refCode!;
//   };

//   // Add a space
//   const createSpace = async (title: string) => {
//     try {
//       const auth = getAuth();
//       const currentUser = auth.currentUser;
//       const refCode = await generateUniqueRefCode();

//       const newDocRef = doc(spacesRef);
//       await setDoc(newDocRef, {
//         id: newDocRef.id, // store the same random ID inside
//         title: title.trim(),
//         isPlus: false,
//         refCode,
//         createdBy: currentUser?.uid,
//         members: [currentUser?.uid],
//       });
//       return { success: true, msg: "Space created successfully" };
//     } catch (error) {
//       return { success: false, msg: (error as Error).message };
//     }
//   };

//   const joinSpace = async (refCode: string, uid: string) => {
//     try {
//       const q = query(spacesRef, where("refCode", "==", refCode));
//       const querySnapshot = await getDocs(q);

//       if (querySnapshot.empty) {
//         console.log("No space found with that code");
//         return { success: false, message: "Invalid code" };
//       }

//       // Get first matched space (refCode should be unique)
//       const spaceDoc = querySnapshot.docs[0].ref;

//       // Add user to members
//       await updateDoc(spaceDoc, {
//         members: arrayUnion(uid),
//       });

//       return { success: true };
//     } catch (err) {
//       console.error("Error joining space:", err);
//       return { success: false, message: "Something went wrong" };
//     }
//   };

//   const getUserSpaces = (uid: string) => {
//     const q = query(spacesRef, where("members", "array-contains", uid));

//     return onSnapshot(q, (snapshot) => {
//       const data = snapshot.docs.map((doc) => doc.data() as SpaceType);
//       setSpaces(data); // using the state in SpaceProvider
//     });
//   };

//   const deleteSpace = async (spaceId: string) => {
//     try {
//       const auth = getAuth();
//       const currentUser = auth.currentUser;

//       if (!currentUser) {
//         return { success: false, msg: "User not authenticated" };
//       }

//       // Get the space document
//       const spaceDocRef = doc(spacesRef, spaceId);
//       const snapshot = await getDoc(spaceDocRef);

//       if (!snapshot.exists()) {
//         return { success: false, msg: "Space not found" };
//       }

//       const spaceData = snapshot.data();

//       // Optional: Only allow creator to delete
//       if (spaceData.createdBy !== currentUser.uid) {
//         return {
//           success: false,
//           msg: "You are not allowed to delete this space",
//         };
//       }

//       await deleteDoc(spaceDocRef);
//       router.back();

//       return { success: true, msg: "Space deleted successfully" };
//     } catch (error) {
//       return { success: false, msg: (error as Error).message };
//     }
//   };

//   const fetchMembers = async (spaceId: string) => {
//     // Get space document
//     const spaceRef = doc(firestore, "spaces", spaceId);
//     const spaceSnap = await getDoc(spaceRef);

//     if (!spaceSnap.exists()) return [];

//     const { members } = spaceSnap.data();
//     if (!members || members.length === 0) return [];

//     // Query users by UIDs
//     const usersRef = collection(firestore, "users");
//     const q = query(usersRef, where("uid", "in", members));
//     const querySnap = await getDocs(q);

//     // Map to dropdown format
//     return querySnap.docs.map((doc) => {
//       const user = doc.data();
//       return {
//         label: user.name || "unknown",
//         value: user.name || "unknown",
//       };
//     });
//   };

//   const contextValue: SpaceContextType = {
//     spaces,
//     createSpace,
//     getUserSpaces,
//     joinSpace,
//     deleteSpace,
//     fetchMembers,
//   };

//   return (
//     <SpaceContext.Provider value={contextValue}>
//       {children}
//     </SpaceContext.Provider>
//   );
// };

// export const useSpace = (): SpaceContextType => {
//   const context = useContext(SpaceContext);
//   if (!context) {
//     throw new Error("useSpace must be wrapped inside SpaceProvider");
//   }
//   return context;
// };
