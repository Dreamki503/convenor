import { supabase } from "@/config/supabaseClient";
import { SpaceContextType, SpaceType } from "@/types";
import { createContext, useContext, useState } from "react";
import { useAuth } from "./authContext";

// initialize the context
const SpaceContext = createContext<SpaceContextType | null>(null);

export const SpaceProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAuth();
  const [spaces, setSpaces] = useState<SpaceType[]>([]);

  function generateRefCode() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  const createSpace = async (title: string, created_by: string) => {
    const refCode = generateRefCode();

    const { data, error } = await supabase
      .from("community")
      .insert({
        name: title,
        ref_code: refCode,
      })
      .select();

    if (error) {
      console.error(error.message);
    } else {
      await supabase.from("community_members").insert({
        community_id: data[0].id,
        user_id: user?.uid,
      });
    }
  };

  const getSpaces = async () => {
    const { data, error } = await supabase
      .from("community_members")
      .select(
        `
      community:community_id (
        id,
        name,
        image_url,
        ref_code,
        created_by
      )
    `
      )
      .eq("user_id", user?.uid);

    if (error) {
      console.error(error.message);
      return;
    } else {
      // data is an array of community_members with nested community object
      const communities = data.map((item) => item.community);
      return communities;
    }
  };

  const contextValue: SpaceContextType = {
    spaces,
    createSpace,
    getSpaces,
  };

  return (
    <SpaceContext.Provider value={contextValue}>
      {children}
    </SpaceContext.Provider>
  );
};

export const useSpace = (): SpaceContextType => {
  const context = useContext(SpaceContext);
  if (!context) {
    throw new Error("useSpace must be wrapped inside SpaceProvider");
  }
  return context;
};
