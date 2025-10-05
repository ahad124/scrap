/* eslint-disable react-native/no-inline-styles */
import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { ThemeContext } from './theme/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const mockHistory = [
  {
    id: '1',
    scrapType: 'Aluminum',
    quantity: '10 kg',
    date: '2025-08-01',
    amount: '₨ 1500',
  },
  {
    id: '2',
    scrapType: 'Plastic',
    quantity: '5 kg',
    date: '2025-07-28',
    amount: '₨ 600',
  },
  {
    id: '3',
    scrapType: 'Iron',
    quantity: '12 kg',
    date: '2025-07-20',
    amount: '₨ 1800',
  },
];

const scrapIcons = {
  Aluminum: 'robot-industrial',
  Plastic: 'bottle-soda',
  Iron: 'weight',
};

const HistoryScreen = () => {
  const { colors } = useContext(ThemeContext);

  const renderItem = ({ item }) => (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.header}>
        <Icon
          name={scrapIcons[item.scrapType] || 'recycle'}
          size={28}
          color={colors.icon}
          style={{ marginRight: 10 }}
        />
        <Text style={[styles.type, { color: colors.text }]}>{item.scrapType}</Text>
      </View>

      <View style={styles.detailRow}>
        <Icon name="scale" size={20} color={colors.iconMuted} />
        <Text style={[styles.detailText, { color: colors.text }]}> {item.quantity}</Text>
      </View>

      <View style={styles.detailRow}>
        <Icon name="calendar" size={20} color={colors.iconMuted} />
        <Text style={[styles.detailText, { color: colors.text }]}> {item.date}</Text>
      </View>

      <View style={styles.detailRow}>
        <Icon name="currency-inr" size={20} color={colors.iconMuted} />
        <Text style={[styles.amount, { color: colors.text }]}> {item.amount}</Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Transaction History</Text>
      <FlatList
        data={mockHistory}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    alignSelf: 'center',
  },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  type: {
    fontSize: 18,
    fontWeight: '600',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 15,
    marginLeft: 8,
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default HistoryScreen;
