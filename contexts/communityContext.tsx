import { supabase } from "@/config/supabaseClient";
import { CommunityContextType } from "@/types";
import { createContext, useContext } from "react";
import { useAuth } from "./authContext";

// initialize the context
const communityContext = createContext<CommunityContextType | null>(null);

export const CommunityProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAuth();

  function generateRefCode() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  const createCommunity = async (title: string, created_by: string) => {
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

  const getCommunities = async () => {
    const { data, error } = await supabase
      .from("community_members")
      .select(
        `
      community:community_id (
        id,
        name,
        image_url,
        ref_code,
        created_by,
        num_members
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

  const contextValue: CommunityContextType = {
    createCommunity,
    getCommunities,
  };

  return (
    <communityContext.Provider value={contextValue}>
      {children}
    </communityContext.Provider>
  );
};

export const useCommunity = (): CommunityContextType => {
  const context = useContext(communityContext);
  if (!context) {
    throw new Error("useSpace must be wrapped inside SpaceProvider");
  }
  return context;
};
