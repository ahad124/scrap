/* eslint-disable react/no-unstable-nested-components */
/* AdminHomeScreen.jsx */
/* eslint-disable react-native/no-inline-styles */
import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { ThemeContext } from './theme/ThemeContext'; // adjust path if needed

const AdminHomeScreen = () => {
  const { colors} = useContext(ThemeContext);
  const navigation = useNavigation();

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ pending: 0, accepted: 0, denied: 0 });
  const [recentPending, setRecentPending] = useState([]);

  useEffect(() => {
  const ordersRef = firestore().collection('orders');
  if (!ordersRef) {
    console.error('ordersRef is undefined!');
    return;
  }

  // ---- Pending Orders Listener ----
  const unsubPending = ordersRef
    .where('status', '==', 'pending')
    .onSnapshot(
      (snap) => {
        if (!snap) {
          setStats(prev => ({ ...prev, pending: 0 }));
          setRecentPending([]);
          setLoading(false);
          return;
        }

        setStats(prev => ({ ...prev, pending: snap.size || 0 }));

        // Recent 3 pending items
        const items = snap.docs
          ? snap.docs.slice(0, 3).map(d => ({ id: d.id, ...d.data() }))
          : [];
        setRecentPending(items);

        setLoading(false);
      },
      (error) => {
        console.error('Error fetching pending orders:', error);
        setLoading(false);
      }
    );

  // ---- Accepted Orders Listener ----
  const unsubAccepted = ordersRef
    .where('status', '==', 'accepted')
    .onSnapshot(
      (snap) => {
        setStats(prev => ({ ...prev, accepted: snap?.size || 0 }));
      },
      (error) => {
        console.error('Error fetching accepted orders:', error);
      }
    );

  // ---- Denied Orders Listener ----
  const unsubDenied = ordersRef
    .where('status', '==', 'denied')
    .onSnapshot(
      (snap) => {
        setStats(prev => ({ ...prev, denied: snap?.size || 0 }));
      },
      (error) => {
        console.error('Error fetching denied orders:', error);
      }
    );

  // ---- Cleanup ----
  return () => {
    unsubPending && unsubPending();
    unsubAccepted && unsubAccepted();
    unsubDenied && unsubDenied();
  };
}, []);


  const handleLogout = () => {
    auth()
      .signOut()
      .then(() => {
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
      })
      .catch(err => {
        console.warn('Logout error', err);
      });
  };

  // Quick action nav
  const goTo = (screen) => navigation.navigate(screen);

  const StatCard = ({ label, value, icon, color }) => (
    <Animatable.View animation="fadeInUp" duration={700} style={[styles.statCard, { backgroundColor: colors.card }]}>
      <View style={styles.statRow}>
        <View style={[styles.statIconWrap, { backgroundColor: color }]}>
          <Icon name={icon} size={20} color="#fff" />
        </View>
        <View>
          <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
          <Text style={[styles.statLabel, { color: colors.text }]}>{label}</Text>
        </View>
      </View>
    </Animatable.View>
  );
  const QuickTile = ({ icon, label, screen, delay = 0 }) => (
    <Animatable.View animation="fadeInUp" delay={delay} duration={600} style={{ flex: 1 }}>
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => goTo(screen)}
        style={[styles.tile, { backgroundColor: colors.card }]}
      >
        <Icon name={icon} size={28} color={colors.primary} />
        <Text style={[styles.tileText, { color: colors.text }]}>{label}</Text>
      </TouchableOpacity>
    </Animatable.View>
  );

  const RecentItem = ({ item, index }) => (
  <Animatable.View
    animation="fadeInUp"
    delay={index * 120}
    style={[styles.recentCard, { backgroundColor: colors.card }]}
  >
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {/* Show first uploaded image if available */}
      {item.images && item.images.length > 0 ? (
        <Image
          source={{ uri: item.images[0] }}
          style={{ width: 50, height: 50, borderRadius: 8, marginRight: 10 }}
        />
      ) : (
        <Icon
          name="image-off"
          size={36}
          color={colors.primary}
          style={{ marginRight: 10 }}
        />
      )}

      <View style={{ flex: 1 }}>
        <Text
          style={[styles.recentTitle, { color: colors.text }]}
          numberOfLines={1}
        >
          {item.userName || item.customerName || 'Unknown'}
        </Text>

        {/* Show scrapType and quantity */}
        <Text style={{ color: colors.text, fontSize: 13 }}>
          {item.scrapType || 'Scrap'} — {item.quantity || '—'}
        </Text>

        {/* Show Sell / Donate option */}
        <Text style={{ color: colors.text, fontSize: 12, opacity: 0.7 }}>
          {item.option || 'N/A'}
        </Text>
      </View>

      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{ color: colors.text, fontSize: 12 }}>
          {item.createdAt
            ? new Date(item.createdAt).toLocaleDateString()
            : new Date().toLocaleDateString()}
        </Text>
        <Text style={{ color: '#FFA000', fontWeight: '700' }}>PENDING</Text>
      </View>
    </View>
  </Animatable.View>
);



  return (
    <ScrollView style={[styles.outer, { backgroundColor: colors.background }]} contentContainerStyle={{ padding: 16 }}>
      {/* Animated header banner */}
      <Animatable.View
  animation="fadeInDown"
  duration={700}
  style={[
    styles.header,
    {
      backgroundColor: '#4CAF50',
      borderRadius: 16,
      paddingVertical: 20,
      paddingHorizontal: 18,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.25,
      shadowRadius: 6,
      elevation: 6,
    },
  ]}
>
  <View style={{ flex: 1 }}>
    <Text style={[styles.welcome, { color: '#fff', fontSize: 16, fontWeight: '600', letterSpacing: 0.5 }]}>
      Welcome back,
    </Text>
    <Text style={[styles.adminName, { color: '#fff', fontSize: 26, fontWeight: '800' }]}>
      Admin
    </Text>
    <Text style={[styles.tagline, { color: 'rgba(255,255,255,0.85)', fontSize: 14, marginTop: 6 }]}>
      Quick overview of your platform
    </Text>
  </View>
  <Image
    source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
    style={[styles.headerAvatar, { borderColor: '#fff', borderWidth: 2, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 4, elevation: 4 }]}
  />
</Animatable.View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <StatCard label="Pending" value={stats.pending} icon="progress-clock" color="#FFA000" />
        <StatCard label="Accepted" value={stats.accepted} icon="check-circle" color="#4CAF50" />
        <StatCard label="Denied" value={stats.denied} icon="close-circle" color="#E53935" />
      </View>

      {/* Quick actions */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
      <View style={styles.tilesRow}>
        <QuickTile icon="clipboard-list" label="Manage Orders" screen="ManageOrders" delay={50}  />
        <QuickTile icon="rate-review" label="Reviews" screen="ManageReviews" delay={100} />
        <QuickTile icon="recycle" label="Scrap Types" screen="ManageScrapTypes" delay={150} />
        <QuickTile icon="account-group" label="Users" screen="ManageUsers" delay={200} />
      </View>

      {/* Recent pending preview */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Pending</Text>
        <TouchableOpacity onPress={() => goTo('ManageOrders')}>
          <Text style={{ color: colors.primary }}>See all</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginVertical: 20 }} />
      ) : recentPending.length === 0 ? (
        <Text style={{ color: colors.text, textAlign: 'center', marginVertical: 20 }}>No pending orders</Text>
      ) : (
        <FlatList
          data={recentPending}
          keyExtractor={(i) => i.id}
          renderItem={({ item, index }) => <RecentItem item={item} index={index} />}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      {/* Logout */}
      <TouchableOpacity style={[styles.logoutBtn, { backgroundColor: colors.error }]} onPress={handleLogout}>
        <Icon name="logout" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AdminHomeScreen;

const styles = StyleSheet.create({
  outer: { flex: 1 },
  header: {
    padding: 18,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
  },
  welcome: { color: '#fff', fontSize: 14 },
  adminName: { color: '#fff', fontSize: 22, fontWeight: '700' },
  tagline: { color: '#e6f2ff', fontSize: 12, marginTop: 6 },
  headerAvatar: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18 },
  statCard: {
    flex: 1,
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 12,
    minHeight: 70,
    justifyContent: 'center',
    elevation: 3,
  },
  statRow: { flexDirection: 'row', alignItems: 'center' },
  statIconWrap: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  statValue: { fontSize: 18, fontWeight: '700' },
  statLabel: { fontSize: 12, opacity: 0.8 },

  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },

  tilesRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 18 },
  tile: {
    width: 80,
    height: 90,
    borderRadius: 12,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 10,
    elevation: 3,
  },
  tileText: { marginTop: 8, fontSize: 14, fontWeight: '600' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },

  recentCard: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },
  recentTitle: { fontSize: 15, fontWeight: '700' },

  logoutBtn: {
    marginTop: 18,
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutText: { color: '#4CAF50', fontWeight: '700', marginLeft: 8 },
});
