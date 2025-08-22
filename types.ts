import React, { ReactNode } from "react";
import { FlatList, TextInput, TextInputProps, TextProps, TextStyle, TouchableOpacityProps, ViewStyle } from "react-native";
import { AnimatedRef, SharedValue } from "react-native-reanimated";

export type ThemeContextType = {
  isSystemTheme: boolean;
  currentTheme: string;
  toggleTheme: (newTheme: string) => void;
  useSystemTheme: () => void
}

export type ScreenWrapperProps = {
  style?: ViewStyle;
  children: React.ReactNode;
}

export type ModalWrapperProps = {
  style?: ViewStyle;
  children: React.ReactNode;
  bg?: string;
}

export interface OnboardingData {
  id: number;
  image: any;
  title: string;
  text: string;
}

export type RenderItemProps = {
  item: OnboardingData;
  index: number;
  x: SharedValue<number>;
}

export type PaginationProps = {
  data: OnboardingData[];
  x: SharedValue<number>;
}

export type DotProps = {
  index: number;
  x: SharedValue<number>;
}

export type OnboardingButtonProps = {
  dataLength: number;
  flatlistIndex: SharedValue<number>;
  flatlistRef: AnimatedRef<FlatList<OnboardingData>>;
  x: SharedValue<number>;
};

export type accountOptionType = {
  title: string;
  icon: React.ReactNode;
  bgColor: string;
  routeName?: any;
}

export type HeaderProps = {
  title?: string;
  style?: ViewStyle;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export type SpaceProps = {
  title?: string | null;
  image?: any;
  onPress?: () => void;
}

export type DashboardTaskProps = {
  title?: string | null;
  description?: string | null;
  status?: string | null;
  onPress?: () => void;
}

export type TaskProps = {
  title?: string | null;
  description?: string | null;
  status?: string | null;
  assignedTo?: string | null
  createdBy?: string | null;
}

export type TypoProps = {
  size?: number;
  color?: string;
  fontWeight?: TextStyle['fontWeight'];
  children: any | null;
  style?: TextStyle;
  textProps?: TextProps;
}

export type BackButtonProps = {
  style?: ViewStyle;
  iconSize?: number;
}

export interface InputProps extends TextInputProps {
  icons?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  inputRef?: React.RefObject<TextInput>;
}

export interface CustomButtonProps extends TouchableOpacityProps {
  style?: ViewStyle;
  onPress?: () => void;
  loading?: boolean;
  hasShadow?: boolean;
  children: React.ReactNode;
}

export type UserType = {
  uid?: string;
  email?: string | null;
  name: string | null;
  image?: any;
} | null;

export type UserDataType = {
  name: string;
  image?: any;
};

export type AuthContextType = {
  user: UserType;
  setUser: Function;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; msg?: string }>;
  register: (
    email: string,
    password: string,
    name: string
  ) => Promise<{ success: boolean; msg?: string }>;
  updateUserData: (userId: string) => Promise<void>;
};

export type ResponseType = {
  success: boolean;
  data?: any;
  msg?: string;
};

// spaces
export type SpaceType = {
  id?: string;
  title: string | null;
  image?: any;
  isPlus?: boolean;
  refCode?: string | null;
  createdBy?: string | null;
  members?: string[]
} | null;

export type SpaceContextType = {
  spaces: SpaceType[];
  createSpace: (
    title: string,
  ) => Promise<{ success: boolean; msg?: string }>;
  getUserSpaces: Function;
  joinSpace: (
    refCode: string,
    uid: string,
  ) => Promise<{ success: boolean; msg?: string }>;
  deleteSpace: (
    spaceID: string,
  ) => Promise<{ success: boolean; msg?: string }>;
  fetchMembers: Function;
  // updateSpaceData: (spaceId: string) => Promise<void>;
};

// tasks
export type TaskType = {
  id?: string;
  title: string | null;
  description: string | null;
  assignedTo: string | null;
  createdBy?: string | null;
  status: string;
} | null;

export type TaskContextType = {
  tasks: TaskType[];
  addTaskToSpace: (
    spaceId: string,
    taskTitle: string,
    description: string,
    createdBy: string,
    assignedTo: string,
    status: string,
  ) => Promise<{ success: boolean; msg?: string }>;
  // deleteTask :(
  //   taskID: string,
  // ) => Promise<{ success: boolean; msg?: string }>;
  // updateSpaceData: (spaceId: string) => Promise<void>;
};