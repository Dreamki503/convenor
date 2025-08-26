// import BackButton from "@/components/BackButton";
// import Button from "@/components/Button";
// import Header from "@/components/Header";
// import ScreenWrapper from "@/components/ScreenWrapper";
// import Typo from "@/components/Typo";
// import { firestore } from "@/config/firebase";
// import { colors, spacingX, spacingY } from "@/constants/theme";
// import { useAuth } from "@/contexts/authContext";
// import { useSpace } from "@/contexts/spaceContext";
// import { useTask } from "@/contexts/taskContext";
// import { scale } from "@/utils/styling";
// import { useLocalSearchParams } from "expo-router";
// import { collection, doc, DocumentData, onSnapshot } from "firebase/firestore";
// import React, { useEffect, useState } from "react";
// import { StyleSheet, View } from "react-native";

// const spaceModal = () => {
//   const { spaceId } = useLocalSearchParams();
//   const id = Array.isArray(spaceId) ? spaceId[0] : spaceId;
//   const { user } = useAuth();
//   const [spaceData, setSpaceData] = useState<DocumentData | null>(null);
//   const [taskData, setTaskData] = useState<DocumentData | null>(null);
//   const { deleteSpace, fetchMembers } = useSpace();
//   const { addTaskToSpace } = useTask();
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [taskModal, setTaskModal] = useState(false);
//   const [loading, setIsLoading] = useState(false);
//   const [selectedMember, setSelectedMember] = useState(null);
//   const [members, setMembers] = useState<{ label: string; value: string }[]>(
//     []
//   );

//   console.log(spaceId);

//   useEffect(() => {
//     if (!spaceId) return;

//     const unsubscribeSpace = onSnapshot(
//       doc(firestore, "spaces", id),
//       (docSnap) => {
//         if (docSnap.exists()) {
//           setSpaceData(docSnap.data());
//         }
//       }
//     );

//     const tasksRef = collection(firestore, "spaces", id, "tasks");
//     const unsubscribeTasks = onSnapshot(tasksRef, (snapshot) => {
//       const taskData = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setTaskData(taskData);
//     });

//     const loadMembers = async () => {
//       const data = await fetchMembers(id);
//       setMembers(data);
//     };
//     loadMembers();

//     return () => {
//       unsubscribeTasks();
//       unsubscribeSpace();
//     };
//   }, [spaceId]);

//   return (
//     <ScreenWrapper>
//       <View style={{ flex: 1, paddingHorizontal: spacingY._20 }}>
//         <Header title={spaceData?.title || ""} leftIcon={<BackButton />} />
//         <Typo style={{ alignSelf: "center" }}>Code: {spaceData?.refCode}</Typo>
//       </View>

//       <View style={styles.footer}>
//         <Button onPress={() => deleteSpace(spaceData?.id)} style={{ flex: 1 }}>
//           <Typo fontWeight={"700"}>Delete</Typo>
//         </Button>
//       </View>
//     </ScreenWrapper>
//   );
// };

// export default spaceModal;

// const styles = StyleSheet.create({
//   footer: {
//     alignItems: "center",
//     flexDirection: "row",
//     justifyContent: "center",
//     paddingHorizontal: spacingX._20,
//     gap: scale(12),
//     paddingTop: spacingY._15,
//     borderTopColor: colors.neutral700,
//     marginBottom: spacingY._15,
//     borderTopWidth: 1,
//   },
// });
