import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get('window');

// Types
interface MarketplaceItem {
  id: string;
  title: string;
  price: string;
  location: string;
  image: string;
  seller: {
    name: string;
    avatar: string;
  };
  timePosted: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
}

// Sample categories
const categories: Category[] = [
  { id: "1", name: "Vehicles", icon: "🚗" },
  { id: "2", name: "Property Rentals", icon: "🏠" },
  { id: "3", name: "Apparel", icon: "👕" },
  { id: "4", name: "Electronics", icon: "📱" },
  { id: "5", name: "Entertainment", icon: "🎮" },
  { id: "6", name: "Hobbies", icon: "🎨" },
  { id: "7", name: "Home & Garden", icon: "🏡" },
  { id: "8", name: "Musical Instruments", icon: "🎸" },
  { id: "9", name: "Office Supplies", icon: "📋" },
  { id: "10", name: "Pet Supplies", icon: "🐕" },
  { id: "11", name: "Sporting Goods", icon: "⚽" },
  { id: "12", name: "Toys & Games", icon: "🧸" },
];

// Sample marketplace items
const marketplaceItems: MarketplaceItem[] = [
  {
    id: "1",
    title: "iPhone 14 Pro Max - Excellent Condition",
    price: "$850",
    location: "Dhaka, Bangladesh",
    image: "https://picsum.photos/400/300?random=10",
    seller: {
      name: "Ahmed Rahman",
      avatar: "https://i.pravatar.cc/150?img=10",
    },
    timePosted: "2 hours ago",
  },
  {
    id: "2",
    title: "Gaming Chair - Like New",
    price: "$180",
    location: "Gulshan, Dhaka",
    image: "https://picsum.photos/400/300?random=11",
    seller: {
      name: "Sarah Khan",
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    timePosted: "5 hours ago",
  },
  {
    id: "3",
    title: "MacBook Air M2 2022",
    price: "$1,200",
    location: "Dhanmondi, Dhaka",
    image: "https://picsum.photos/400/300?random=12",
    seller: {
      name: "Rakib Hassan",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    timePosted: "1 day ago",
  },
  {
    id: "4",
    title: "Vintage Leather Jacket",
    price: "$75",
    location: "Uttara, Dhaka",
    image: "https://picsum.photos/400/300?random=13",
    seller: {
      name: "Fatima Ali",
      avatar: "https://i.pravatar.cc/150?img=13",
    },
    timePosted: "3 days ago",
  },
  {
    id: "5",
    title: "PlayStation 5 with Games",
    price: "$600",
    location: "Mirpur, Dhaka",
    image: "https://picsum.photos/400/300?random=14",
    seller: {
      name: "Imran Ahmed",
      avatar: "https://i.pravatar.cc/150?img=14",
    },
    timePosted: "1 week ago",
  },
  {
    id: "6",
    title: "Dining Table Set (6 chairs)",
    price: "$300",
    location: "Banani, Dhaka",
    image: "https://picsum.photos/400/300?random=15",
    seller: {
      name: "Nadia Islam",
      avatar: "https://i.pravatar.cc/150?img=15",
    },
    timePosted: "1 week ago",
  },
];

// Search Bar Component
const SearchBar: React.FC = () => {
  const [searchText, setSearchText] = useState("");

  return (
    <View style={styles.searchContainer}>
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search Marketplace"
          placeholderTextColor="#65676b"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>
      <TouchableOpacity style={styles.filterButton}>
        <Text style={styles.filterIcon}>⚙️</Text>
      </TouchableOpacity>
    </View>
  );
};

// Quick Actions Component
const QuickActions: React.FC = () => (
  <View style={styles.quickActions}>
    <TouchableOpacity style={styles.quickAction}>
      <Text style={styles.quickActionIcon}>🛒</Text>
      <Text style={styles.quickActionText}>Buying</Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.quickAction}>
      <Text style={styles.quickActionIcon}>💰</Text>
      <Text style={styles.quickActionText}>Selling</Text>
    </TouchableOpacity>
  </View>
);

// Categories Grid Component
const CategoriesGrid: React.FC = () => (
  <View style={styles.categoriesSection}>
    <Text style={styles.sectionTitle}>Browse all</Text>
    <View style={styles.categoriesGrid}>
      {categories.map((category) => (
        <TouchableOpacity key={category.id} style={styles.categoryItem}>
          <Text style={styles.categoryIcon}>{category.icon}</Text>
          <Text style={styles.categoryText}>{category.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

// Marketplace Item Card Component
const ItemCard: React.FC<{ item: MarketplaceItem }> = ({ item }) => (
  <TouchableOpacity style={styles.itemCard}>
    <Image source={{ uri: item.image }} style={styles.itemImage} />
    <View style={styles.itemInfo}>
      <Text style={styles.itemPrice}>{item.price}</Text>
      <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
      <Text style={styles.itemLocation}>{item.location}</Text>
      <Text style={styles.itemTime}>{item.timePosted}</Text>
    </View>
  </TouchableOpacity>
);

// Featured Items Component
const FeaturedItems: React.FC = () => (
  <View style={styles.featuredSection}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Today's picks</Text>
      <TouchableOpacity>
        <Text style={styles.seeAllText}>See all</Text>
      </TouchableOpacity>
    </View>
    <FlatList
      data={marketplaceItems}
      renderItem={({ item }) => <ItemCard item={item} />}
      keyExtractor={(item) => item.id}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      columnWrapperStyle={styles.row}
      scrollEnabled={false}
    />
  </View>
);

export default function MarketplaceScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {/* Search Bar */}
        <SearchBar />

        {/* Quick Actions */}
        <QuickActions />

        {/* Categories */}
        <CategoriesGrid />

        {/* Featured Items */}
        <FeaturedItems />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
  },
  scrollView: {
    flex: 1,
  },

  // Search Bar
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    alignItems: "center",
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f2f5",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
    color: "#65676b",
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#050505",
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f2f5",
    justifyContent: "center",
    alignItems: "center",
  },
  filterIcon: {
    fontSize: 20,
  },

  // Quick Actions
  quickActions: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginTop: 8,
    paddingVertical: 16,
    paddingHorizontal: 16,
    gap: 12,
  },
  quickAction: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f2f5",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  quickActionIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  quickActionText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#050505",
  },

  // Categories
  categoriesSection: {
    backgroundColor: "#fff",
    marginTop: 8,
    paddingVertical: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#050505",
  },
  seeAllText: {
    fontSize: 16,
    color: "#1877f2",
    fontWeight: "600",
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 8,
  },
  categoryItem: {
    width: (width - 48) / 3, // 3 items per row with margins
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 8,
    marginHorizontal: 4,
    marginVertical: 4,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#050505",
    textAlign: "center",
  },

  // Featured Items
  featuredSection: {
    backgroundColor: "#fff",
    marginTop: 8,
    paddingTop: 16,
    paddingBottom: 32,
  },
  row: {
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },

  // Item Card
  itemCard: {
    width: (width - 40) / 2, // 2 items per row with margins
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemImage: {
    width: "100%",
    height: 120,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    resizeMode: "cover",
  },
  itemInfo: {
    padding: 12,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#050505",
    marginBottom: 4,
  },
  itemTitle: {
    fontSize: 14,
    color: "#050505",
    marginBottom: 6,
    lineHeight: 18,
  },
  itemLocation: {
    fontSize: 13,
    color: "#65676b",
    marginBottom: 2,
  },
  itemTime: {
    fontSize: 12,
    color: "#65676b",
  },
});