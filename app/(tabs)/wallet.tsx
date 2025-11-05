import React from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
  ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styled } from 'nativewind';
import { Feather, Ionicons, FontAwesome } from '@expo/vector-icons';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledTouchableOpacity = styled(TouchableOpacity);

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;
const CARD_MARGIN = (width - CARD_WIDTH) / 2;

type FeatherIconName = React.ComponentProps<typeof Feather>['name'];

interface CardItem {
  id: string;
  last4: string;
  holderName: string;
  expiry: string;
  bgColor: string;
}

interface ActionItem {
  icon: FeatherIconName;
  label: string;
  color: string;
  iconColor: string;
}

const AppHeader = () => (
  <StyledView className="flex-row items-center justify-between px-5 pb-3 pt-5">
    <StyledView className="flex-row items-center space-x-2">
      <StyledView className="h-10 w-10 rotate-[-15deg] items-center justify-center rounded-lg bg-blue-800">
        <Feather name="wind" size={24} color="white" />
      </StyledView>
      <StyledText className="text-2xl font-bold text-gray-800">Fastfin</StyledText>
    </StyledView>

    <StyledView className="flex-row items-center space-x-4">
      <StyledTouchableOpacity>
        <Ionicons name="notifications-outline" size={26} color="gray" />
        <StyledView className="absolute right-0 top-0 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
      </StyledTouchableOpacity>
      <StyledTouchableOpacity>
        <StyledImage
          source={{ uri: 'https://placehold.co/40x40/E2E8F0/A0AEC0?text=User' }}
          className="h-10 w-10 rounded-full"
        />
      </StyledTouchableOpacity>
    </StyledView>
  </StyledView>
);

const CreditCardItem = ({ item }: { item: CardItem }) => (
  <StyledView
    className="justify-between rounded-2xl p-6"
    style={{
      width: CARD_WIDTH,
      height: CARD_WIDTH * 0.6,
      backgroundColor: item.bgColor,
    }}>
    <StyledView className="flex-row items-start justify-between">
      <StyledText className="text-2xl font-bold italic text-white">VISA</StyledText>
      <StyledView className="h-8 w-12 rounded-md bg-yellow-300/30" />
    </StyledView>

    <StyledText className="text-2xl font-medium tracking-widest text-white">
      **** **** **** {item.last4}
    </StyledText>

    <StyledView className="flex-row items-end justify-between">
      <StyledView>
        <StyledText className="text-xs text-white/70">Card Holder Name</StyledText>
        <StyledText className="text-base font-medium text-white">{item.holderName}</StyledText>
      </StyledView>
      <StyledView>
        <StyledText className="text-xs text-white/70">Expiry Date</StyledText>
        <StyledText className="text-base font-medium text-white">{item.expiry}</StyledText>
      </StyledView>
    </StyledView>
  </StyledView>
);

const BalanceInfo = () => (
  <StyledView className="mx-5 flex-row items-center justify-between rounded-2xl bg-white p-5">
    <StyledView className="flex-row items-center space-x-3">
      <StyledView className="h-12 w-12 items-center justify-center rounded-full bg-gray-100">
        <FontAwesome name="usd" size={24} color="#3B82F6" />
      </StyledView>
      <StyledView>
        <StyledText className="text-base font-medium text-gray-800">USD</StyledText>
        <StyledText className="text-xs text-gray-500">LT12 **** **** 1010</StyledText>
      </StyledView>
    </StyledView>

    <StyledView className="flex-row items-center space-x-2">
      <StyledText className="text-xl font-bold text-gray-800">15,402.01</StyledText>
      <StyledTouchableOpacity className="h-7 w-7 items-center justify-center rounded-full bg-gray-100">
        <Feather name="chevron-right" size={16} color="gray" />
      </StyledTouchableOpacity>
    </StyledView>
  </StyledView>
);

export default function WalletScreen() {
  const cards: CardItem[] = [
    {
      id: '1',
      last4: '1234',
      holderName: 'John Green',
      expiry: '06/27',
      bgColor: '#4A56E2',
    },
    {
      id: '2',
      last4: '5678',
      holderName: 'John Green',
      expiry: '08/28',
      bgColor: '#2D3748',
    },
  ];

  const actions: ActionItem[] = [
    {
      icon: 'send',
      label: 'Send Funds',
      color: '#EBF4FF',
      iconColor: '#3B82F6',
    },
    {
      icon: 'users',
      label: 'Browse People',
      color: '#FFF5E6',
      iconColor: '#F97316',
    },
    {
      icon: 'bar-chart-2',
      label: 'Get Reports',
      color: '#FEF9C3',
      iconColor: '#EAB308',
    },
  ];

  const renderQuickAction: ListRenderItem<ActionItem> = ({ item }) => (
    <StyledView className="items-center space-y-2">
      <StyledTouchableOpacity
        className="h-16 w-16 items-center justify-center rounded-2xl"
        style={{ backgroundColor: item.color }}>
        <Feather name={item.icon} size={24} color={item.iconColor} />
      </StyledTouchableOpacity>
      <StyledText className="text-xs font-medium text-gray-600">{item.label}</StyledText>
    </StyledView>
  );

  const renderCardItem: ListRenderItem<CardItem> = ({ item }) => <CreditCardItem item={item} />;

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}>
        <AppHeader />

        <StyledView className="mt-4">
          <FlatList
            data={cards}
            renderItem={renderCardItem}
            keyExtractor={(item) => item.id}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH + 16}
            decelerationRate="fast"
            contentContainerStyle={{
              paddingHorizontal: CARD_MARGIN,
              gap: 16,
            }}
          />
        </StyledView>

        <StyledView className="mt-6">
          <BalanceInfo />
        </StyledView>

        <StyledView className="mt-6 px-5">
          <StyledText className="mb-4 text-lg font-semibold text-gray-800">
            Quick Actions
          </StyledText>
          <FlatList
            data={actions}
            renderItem={renderQuickAction}
            keyExtractor={(item) => item.label}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 24 }}
          />
        </StyledView>

        <StyledView className="mt-6 px-5">
          <StyledText className="mb-4 text-lg font-semibold text-gray-800">Transactions</StyledText>
          <StyledView className="h-24 items-center justify-center rounded-2xl bg-white">
            <StyledText className="text-gray-400">(İşlem listesi buraya gelecek)</StyledText>
          </StyledView>
        </StyledView>
      </ScrollView>
    </SafeAreaView>
  );
}
