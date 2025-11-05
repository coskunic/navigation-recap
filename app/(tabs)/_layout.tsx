import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
// ViewStyle tipini ve Platform'u import ediyoruz
import { View, Text, Platform, ViewStyle } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);

// Prop tiplerini tanımlıyoruz
interface CustomTabBarButtonProps {
  children: React.ReactNode;
  onPress?: (e?: any) => void;
}

// Görseldeki gibi özel bir orta (action) buton oluşturuyoruz.
const CustomTabBarButton: React.FC<CustomTabBarButtonProps> = ({ children, onPress }) => (
  <StyledView
    className="top-[-20px] items-center justify-center"
    style={{
      shadowColor: '#7F5DF0',
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.25,
      shadowRadius: 3.5,
      elevation: 5,
    }}>
    <StyledView
      className="h-[60px] w-[60px] items-center justify-center rounded-full bg-blue-600"
      onTouchEnd={onPress}>
      <Feather name="plus" size={30} color="#fff" />
    </StyledView>
  </StyledView>
);

export default function TabsLayout() {
  // tabBarStyle için tipi ve stili ayrı bir değişkende tanımlayalım
  const tabBarStyle: ViewStyle = {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 30 : 20,
    left: 20,
    right: 20,
    backgroundColor: '#ffffff',
    borderRadius: 15,
    height: 70,
    // --- DÜZELTME BURADA ---
    // Çakışmayı çözmek için platforma özel stilleri ayırıyoruz
    // Artık 'elevation: 0' yok ve 'styles.shadow' kullanılmıyor.
    ...Platform.select({
      ios: {
        // iOS için gölge stilleri
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 10,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.5,
      },
      android: {
        // Android için (tasarımdaki gibi) gölge
        elevation: 5,
      },
    }),
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        // Düzeltilmiş ve type-safe stil objesini atıyoruz
        tabBarStyle: tabBarStyle,
      }}>
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Wallet',
          tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
            <StyledView className="top-[5px] items-center justify-center">
              <Ionicons
                name={focused ? 'wallet' : 'wallet-outline'}
                size={24}
                color={focused ? '#4B5563' : '#A0AEC0'}
              />
              <Text className={`text-[10px] ${focused ? 'text-gray-700' : 'text-gray-400'}`}>
                Wallet
              </Text>
            </StyledView>
          ),
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
            <StyledView className="top-[5px] items-center justify-center">
              <Ionicons
                name={focused ? 'pie-chart' : 'pie-chart-outline'}
                size={24}
                color={focused ? '#4B5563' : '#A0AEC0'}
              />
              <Text className={`text-[10px] ${focused ? 'text-gray-700' : 'text-gray-400'}`}>
                Analytics
              </Text>
            </StyledView>
          ),
        }}
      />
      <Tabs.Screen
        name="action"
        options={{
          title: 'Action',
          tabBarIcon: () => <Feather name="plus" size={30} color="#fff" />,
          tabBarButton: (props: any) => <CustomTabBarButton {...props} />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            console.log('Orta Butona Basıldı!');
          },
        }}
      />
      <Tabs.Screen
        name="investing"
        options={{
          title: 'Investing',
          tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
            <StyledView className="top-[5px] items-center justify-center">
              <MaterialIcons
                name={'candlestick-chart'}
                size={24}
                color={focused ? '#4B5563' : '#A0AEC0'}
              />
              <Text className={`text-[10px] ${focused ? 'text-gray-700' : 'text-gray-400'}`}>
                Investing
              </Text>
            </StyledView>
          ),
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarIcon: ({ color, focused }: { color: string; focused: boolean }) => (
            <StyledView className="top-[5px] items-center justify-center">
              <Ionicons
                name={focused ? 'grid' : 'grid-outline'}
                size={24}
                color={focused ? '#4B5563' : '#A0AEC0'}
              />
              <Text className={`text-[10px] ${focused ? 'text-gray-700' : 'text-gray-400'}`}>
                More
              </Text>
            </StyledView>
          ),
        }}
      />
    </Tabs>
  );
}
