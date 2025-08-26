import { supabase } from "@/config/supabaseClient";
import { AuthContextType, UserDataType, UserType } from "@/types";
import { User } from "@supabase/supabase-js";
import * as FileSystem from "expo-file-system";
import { useRouter } from "expo-router";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<UserType>(null);
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const mapSupabaseUser = (user: User | null): UserType => {
    if (!user) return null;
    return {
      uid: user.id,
      email: user.email,
      name: user.user_metadata?.display_name ?? null,
      image: user.user_metadata?.avatar_url ?? null,
    };
  };

  useEffect(() => {
    // Get current session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(mapSupabaseUser(session?.user ?? null));
      setLoading(false);
    });

    // Listen for changes (login, logout)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(mapSupabaseUser(session?.user ?? null));
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      console.log("Error logging in");
    } else {
      router.replace("/(tabs)/dashboard");
    }
  };

  const register = async (email: string, password: string, name: string) => {
    await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: name } },
    });
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      router.replace("/(auth)/onboarding");
    } else {
      console.log("Error logging out");
    }
  };

  const uploadImage = async (uri: string): Promise<string | null> => {
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      // Convert base64 to Uint8Array
      const buffer = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
      const filePath = `${user?.uid}.jpg`;

      // await supabase.storage.from("user_images").remove([`${user?.uid}.jpg`]);
      const { error } = await supabase.storage
        .from("user_images")
        .upload(filePath, buffer, {
          contentType: "image/jpg",
          upsert: false,
        });

      if (error) {
        console.error("Error uploading image: ", error.message);
        return null;
      }

      const { data } = supabase.storage
        .from("user_images")
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (err) {
      console.error("Upload failed:", err);
      return null;
    }
  };

  const updateUser = async (data: UserDataType) => {
    try {
      const { name, image } = data;
      let imageUrl = null;

      if (image?.uri) {
        imageUrl = await uploadImage(image.uri);
      }

      const { data: user, error } = await supabase.auth.updateUser({
        data: {
          ...(name && { display_name: name }),
          ...(imageUrl && { avatar_url: imageUrl }),
        },
      });

      if (error) {
        return { success: false, msg: error.message };
      }

      return { success: true, user };
    } catch (err: any) {
      return { success: false, msg: err.message || "Unknown error" };
    }
  };

  const updateUserData = async (uid: string) => {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    if (!error && user) {
      setUser(mapSupabaseUser(user)); // Your existing mapping logic
    }
  };

  const contextValue: AuthContextType = {
    user,
    setUser,
    login,
    register,
    signOut,
    uploadImage,
    updateUser,
    updateUserData,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be wrapped inside AuthProvider");
  }
  return context;
};
