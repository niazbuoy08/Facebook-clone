import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, FlatList, Image, TouchableOpacity, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { User } from "@/types/user";

// Dummy user data with more Facebook-like information
const allUsers: User[] = [
  { 
    id: "1", 
    name: "Alice Johnson", 
    avatar: "https://i.pravatar.cc/150?img=12",
    mutualFriends: 12,
    location: "New York, NY"
  },
  { 
    id: "2", 
    name: "Bob Smith", 
    avatar: "https://i.pravatar.cc/150?img=13",
    mutualFriends: 8,
    location: "Los Angeles, CA"
  },
  { 
    id: "3", 
    name: "Charlie Brown", 
    avatar: "https://i.pravatar.cc/150?img=14",
    mutualFriends: 5,
    location: "Chicago, IL"
  },
  { 
    id: "4", 
    name: "Diana Prince", 
    avatar: "https://i.pravatar.cc/150?img=15",
    mutualFriends: 15,
    location: "Miami, FL"
  },
  { 
    id: "5", 
    name: "Ethan Hunt", 
    avatar: "https://i.pravatar.cc/150?img=16",
    mutualFriends: 3,
    location: "Seattle, WA"
  },
];

// Recent searches (Facebook-like feature)
const recentSearches = [
  "Alice Johnson",
  "Travel groups",
  "Photography",
];

export default function SearchScreen() {
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<User[]>([]);
  const [isSearchActive, setIsSearchActive] = useState<boolean>(false);

  const handleSearch = (text: string) => {
    setQuery(text);
    setIsSearchActive(text.length > 0);
    
    if (text.trim().length > 0) {
      const filtered = allUsers.filter((user) =>
        user.name.toLowerCase().includes(text.toLowerCase()) ||
        user.location.toLowerCase().includes(text.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setIsSearchActive(false);
  };

  const renderUser = ({ item }: { item: User }) => (
    <TouchableOpacity style={styles.userCard} activeOpacity={0.7}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.userInfo}>
        <Text style={styles.username}>{item.name}</Text>
        <Text style={styles.mutualFriends}>
          {item.mutualFriends} mutual friends • {item.location}
        </Text>
      </View>
      <TouchableOpacity style={styles.addFriendBtn}>
        <Text style={styles.addFriendText}>Add Friend</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderRecentSearch = ({ item }: { item: string }) => (
    <TouchableOpacity style={styles.recentSearchItem} activeOpacity={0.7}>
      <View style={styles.searchIcon}>
        <Text style={styles.searchIconText}>🔍</Text>
      </View>
      <Text style={styles.recentSearchText}>{item}</Text>
      <TouchableOpacity style={styles.removeBtn}>
        <Text style={styles.removeText}>✕</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search Facebook"
            value={query}
            onChangeText={handleSearch}
            placeholderTextColor="#65676B"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={clearSearch} style={styles.clearBtn}>
              <Text style={styles.clearText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Content */}
      {!isSearchActive ? (
        // Recent searches when not actively searching
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Recent</Text>
          <FlatList
            data={recentSearches}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderRecentSearch}
            showsVerticalScrollIndicator={false}
          />
        </View>
      ) : (
        // Search results
        <View style={styles.content}>
          {results.length > 0 ? (
            <>
              <Text style={styles.sectionTitle}>People</Text>
              <FlatList
                data={results}
                keyExtractor={(item) => item.id}
                renderItem={renderUser}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
              />
            </>
          ) : (
            <View style={styles.noResults}>
              <Text style={styles.noResultsTitle}>No results found</Text>
              <Text style={styles.noResultsSubtitle}>
                Try searching for something else
              </Text>
            </View>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E4E6EA",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1C1E21",
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F2F5",
    borderRadius: 20,
    paddingHorizontal: 12,
    height: 40,
  },
  searchIcon: {
    fontSize: 16,
    color: "#65676B",
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#1C1E21",
    paddingVertical: 8,
  },
  clearBtn: {
    padding: 4,
  },
  clearText: {
    fontSize: 16,
    color: "#65676B",
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1C1E21",
    marginTop: 16,
    marginBottom: 12,
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1C1E21",
    marginBottom: 2,
  },
  mutualFriends: {
    fontSize: 13,
    color: "#65676B",
  },
  addFriendBtn: {
    backgroundColor: "#1877F2",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addFriendText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  recentSearchItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  recentSearchText: {
    flex: 1,
    fontSize: 16,
    color: "#1C1E21",
    marginLeft: 8,
  },
  removeBtn: {
    padding: 8,
  },
  removeText: {
    fontSize: 14,
    color: "#65676B",
  },
  noResults: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 60,
  },
  noResultsTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1C1E21",
    marginBottom: 8,
  },
  noResultsSubtitle: {
    fontSize: 16,
    color: "#65676B",
    textAlign: "center",
  },
});