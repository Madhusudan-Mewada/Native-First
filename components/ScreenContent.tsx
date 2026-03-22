import React from 'react';
import { Text, View } from 'react-native';

interface ScreenContentProps {
  title: string;
  path: string;
  children?: React.ReactNode;
}

export const ScreenContent: React.FC<ScreenContentProps> = ({  children }) => {
  return (
    <View className={styles.container}>
      {children}
    </View>
  );
};

const styles = {
  container: `flex-1 bg-white px-3 py-4`,
  separator: `h-[1px] my-7 w-4/5 bg-gray-200`,
  title: `text-xl font-bold`,
};
