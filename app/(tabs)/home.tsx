import React, { useState } from "react";
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  Image, 
  ScrollView, 
  TouchableOpacity,
  Dimensions 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Post } from "@/types/post";
import { User } from "@/types/user";

const { width } = Dimensions.get('window');

// Dummy users with more realistic data
const users: User[] = [
  { id: "1", name: "Alice Johnson", avatar: "https://i.pravatar.cc/150?img=1" },
  { id: "2", name: "Bob Smith", avatar: "https://i.pravatar.cc/150?img=2" },
  { id: "3", name: "Charlie Brown", avatar: "https://i.pravatar.cc/150?img=3" },
  { id: "4", name: "Diana Wilson", avatar: "https://i.pravatar.cc/150?img=4" },
  { id: "5", name: "Emma Davis", avatar: "https://i.pravatar.cc/150?img=5" },
  { id: "6", name: "Frank Miller", avatar: "https://i.pravatar.cc/150?img=6" },
];

// More realistic posts with timestamps
const posts: Post[] = [
  {
    id: "p1",
    user: users[0],
    content: "Just finished an amazing hike at sunrise! The view was absolutely breathtaking 🌅 Nature never fails to amaze me. Feeling grateful for moments like these.",
    image: "https://picsum.photos/600/400?random=1",
    likes: 127,
    comments: 23,
    shares: 5,
    createdAt: "2 hours ago",
  },
  {
    id: "p2",
    user: users[1],
    content: "Weekend vibes with the crew! 🎉 Had the best time at the local food festival. The tacos were incredible!",
    image: "https://picsum.photos/600/400?random=2",
    likes: 89,
    comments: 12,
    shares: 3,
    createdAt: "4 hours ago",
  },
  {
    id: "p3",
    user: users[2],
    content: "Finally learned how to make homemade pasta from scratch! It's messier than I thought but so worth it. Can't wait to try different shapes next time 🍝",
    image: "https://picsum.photos/600/400?random=3",
    likes: 156,
    comments: 31,
    shares: 8,
    createdAt: "6 hours ago",
  },
  {
    id: "p4",
    user: users[3],
    content: "Thoughts on the new season? I'm completely hooked and can't stop binge watching! No spoilers please 📺",
    likes: 43,
    comments: 18,
    shares: 2,
    createdAt: "8 hours ago",
  },
  {
    id: "p5",
    user: users[4],
    content: "My little garden is finally blooming! Started this project during lockdown and it's been such a rewarding journey. Green thumb activated! 🌱🌺",
    image: "https://picsum.photos/600/400?random=4",
    likes: 203,
    comments: 45,
    shares: 12,
    createdAt: "12 hours ago",
  },
];

// Create Post Component
const CreatePost: React.FC = () => (
  <View style={styles.createPost}>
    <View style={styles.createPostHeader}>
      <Image source={{ uri: "https://i.pravatar.cc/150?img=7" }} style={styles.userAvatar} />
      <TouchableOpacity style={styles.createPostInput}>
        <Text style={styles.createPostText}>What's on your mind?</Text>
      </TouchableOpacity>
    </View>
    <View style={styles.createPostActions}>
      <TouchableOpacity style={styles.createAction}>
        <Text style={styles.actionIcon}>📹</Text>
        <Text style={styles.actionText}>Live</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.createAction}>
        <Text style={styles.actionIcon}>📸</Text>
        <Text style={styles.actionText}>Photo</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.createAction}>
        <Text style={styles.actionIcon}>📍</Text>
        <Text style={styles.actionText}>Check In</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// PostCard Component with Facebook-like interactions
const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  return (
    <View style={styles.postCard}>
      {/* Header */}
      <View style={styles.postHeader}>
        <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.username}>{post.user.name}</Text>
          <Text style={styles.timestamp}>{post.createdAt}</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Text style={styles.moreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <Text style={styles.content}>{post.content}</Text>
      {post.image && (
        <TouchableOpacity>
          <Image source={{ uri: post.image }} style={styles.postImage} />
        </TouchableOpacity>
      )}

      {/* Engagement Stats */}
      <View style={styles.engagementStats}>
        <View style={styles.likesInfo}>
          <View style={styles.reactionIcons}>
            <Text style={styles.reactionIcon}>👍</Text>
            <Text style={styles.reactionIcon}>❤️</Text>
            <Text style={styles.reactionIcon}>😂</Text>
          </View>
          <Text style={styles.engagementText}>{likeCount}</Text>
        </View>
        <View style={styles.commentsShares}>
          <Text style={styles.engagementText}>{post.comments} comments</Text>
          {post.shares && post.shares > 0 && (
            <Text style={styles.engagementText}>{post.shares} shares</Text>
          )}
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.actionButton, liked && styles.likedButton]} 
          onPress={handleLike}
        >
          <Text style={[styles.actionIcon, liked && styles.likedIcon]}>
            {liked ? "👍" : "👍"}
          </Text>
          <Text style={[styles.actionText, liked && styles.likedText]}>Like</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>Comment</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>📤</Text>
          <Text style={styles.actionText}>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Stories Component with Facebook styling
const Stories: React.FC = () => (
  <View style={styles.storiesContainer}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.stories}>
      {/* Create Story */}
      <TouchableOpacity style={styles.createStory}>
        <Image source={{ uri: "https://i.pravatar.cc/150?img=7" }} style={styles.createStoryImage} />
        <View style={styles.createStoryOverlay}>
          <Text style={styles.createStoryIcon}>+</Text>
          <Text style={styles.createStoryText}>Create Story</Text>
        </View>
      </TouchableOpacity>

      {/* User Stories */}
      {users.map((user) => (
        <TouchableOpacity key={user.id} style={styles.story}>
          <Image source={{ uri: user.avatar }} style={styles.storyAvatar} />
          <Text style={styles.storyName} numberOfLines={1}>{user.name.split(' ')[0]}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
);

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <FlatList
        data={[]}
        ListHeaderComponent={() => (
          <View>
            {/* Stories */}
            <Stories />
            
            {/* Create Post */}
            <CreatePost />
          </View>
        )}
        ListFooterComponent={() => (
          <View>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </View>
        )}
        showsVerticalScrollIndicator={false}
        style={styles.feed}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f0f2f5" 
  },

  // Create Post
  createPost: {
    backgroundColor: "#fff",
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e4e6ea",
  },
  createPostHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  createPostInput: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#f0f2f5",
    borderRadius: 20,
  },
  createPostText: {
    fontSize: 16,
    color: "#65676b",
  },
  createPostActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#e4e6ea",
  },
  createAction: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 6,
  },
  actionText: {
    fontSize: 15,
    color: "#65676b",
    fontWeight: "500",
  },

  // Stories
  storiesContainer: {
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e4e6ea",
  },
  stories: { 
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  createStory: {
    width: 110,
    height: 160,
    marginRight: 8,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  createStoryImage: {
    width: "100%",
    height: "70%",
  },
  createStoryOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "40%",
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  createStoryIcon: {
    fontSize: 24,
    color: "#1877f2",
    fontWeight: "bold",
  },
  createStoryText: {
    fontSize: 11,
    color: "#050505",
    fontWeight: "500",
    marginTop: 4,
    textAlign: "center",
  },
  story: { 
    alignItems: "center", 
    marginRight: 8,
    width: 110,
  },
  storyAvatar: { 
    width: 110,
    height: 160,
    borderRadius: 12,
    borderWidth: 3, 
    borderColor: "#1877f2" 
  },
  storyName: { 
    position: "absolute",
    bottom: 8,
    left: 8,
    fontSize: 13,
    fontWeight: "600",
    color: "#fff",
    maxWidth: 94,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: {width: -1, height: 1},
    textShadowRadius: 3
  },

  // Feed
  feed: {
    flex: 1,
  },

  // Posts
  postCard: {
    backgroundColor: "#fff",
    marginTop: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e4e6ea",
  },
  postHeader: { 
    flexDirection: "row", 
    alignItems: "center", 
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatar: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    marginRight: 12 
  },
  userInfo: {
    flex: 1,
  },
  username: { 
    fontWeight: "600", 
    fontSize: 15,
    color: "#050505",
  },
  timestamp: {
    fontSize: 13,
    color: "#65676b",
    marginTop: 1,
  },
  moreButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  moreIcon: {
    fontSize: 20,
    color: "#65676b",
    fontWeight: "bold",
  },
  content: { 
    fontSize: 15,
    lineHeight: 20,
    color: "#050505",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  postImage: { 
    width: width,
    height: 300,
    resizeMode: "cover",
  },

  // Engagement
  engagementStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e4e6ea",
  },
  likesInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  reactionIcons: {
    flexDirection: "row",
    marginRight: 6,
  },
  reactionIcon: {
    fontSize: 16,
    marginLeft: -2,
  },
  engagementText: {
    fontSize: 13,
    color: "#65676b",
  },
  commentsShares: {
    flexDirection: "row",
    gap: 8,
  },

  // Action Buttons
  actionButtons: {
    flexDirection: "row",
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 6,
    marginHorizontal: 4,
  },
  likedButton: {
    backgroundColor: "#e7f3ff",
  },
  likedIcon: {
    color: "#1877f2",
  },
  likedText: {
    color: "#1877f2",
  },
});