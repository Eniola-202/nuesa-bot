import "dotenv/config";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";

import {
  Image,
  KeyboardAvoidingView,
  LayoutAnimation,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: "model",
    text: "Hello! I'm your FUT Minna Engineering Assistant. How can I help you today?",
  },
];

export default function HomeScreen() {
  const { dept, icon } = useLocalSearchParams<{ dept: string; icon: string }>();

  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    // Animate the layout when a new message appears
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    const newMsg = { id: Date.now(), sender: "user", text: inputText };
    setMessages((prev) => [...prev, newMsg]);
    setInputText("");

    // Simulate AI response delay
    setTimeout(() => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: `I can certainly help you with ${dept || "that"}. Give me a moment to look up the details.`,
        },
      ]);
    }, 1000);
    // const { dept, icon } = useLocalSearchParams<{ dept: string; icon: string }>();

    // const [messages, setMessages] = useState(INITIAL_MESSAGES);
    // const [inputText, setInputText] = useState("");
    // const [isRecording, setIsRecording] = useState(false);
    // const scrollViewRef = useRef<ScrollView>(null);
    // const API_KEY = "AIzaSyBYg-ABfzzMuRet1NP1nVlgqVZus6o92rY";
    // const ai = new GoogleGenerativeAI(API_KEY);
    // const model = ai.getGenerativeModel({ model: "gemini-3-flash-preview" });
    // const chatSession = useRef(
    //   model.startChat({
    //     history: [
    //       {
    //         role: "user",
    //         parts: [
    //           {
    //             text: `You are an assistant for the ${dept} department. Help the student accordingly.`,
    //           },
    //         ],
    //       },
    //       {
    //         role: "model",
    //         parts: [
    //           {
    //             text: "Understood. I am ready to help with departmental inquiries.",
    //           },
    //         ],
    //       },
    //     ],
    //   }),
    // );
    // // Auto-scroll to bottom when messages change
    // useEffect(() => {
    //   setTimeout(() => {
    //     scrollViewRef.current?.scrollToEnd({ animated: true });
    //   }, 100);
    // }, [messages]);
    // const handleSend = async () => {
    //   if (!inputText.trim()) return;
    //   // const userText = inputText.trim();

    //   // Animate the layout when a new message appears
    //   LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    //   const newMsg = { id: Date.now(), sender: "user", text: inputText };
    //   setMessages((prev) => [...prev, newMsg]);
    //   setInputText("");

    //   try {
    //     const result = await chatSession.current.sendMessage(inputText);

    //     // Simulate AI response delay
    //     LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    //     setMessages((prev) => [
    //       ...prev,
    //       {
    //         id: Date.now() + 1,
    //         sender: "model",
    //         text: result.response.text(),
    //       },
    //     ]);
    //   } catch (error) {
    //     console.log(error);
    //   }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* <TopHeader /> */}

      {/* Department Sub-header matches Figma layout */}
      <View style={styles.chatHeader}>
        <View style={styles.chatHeaderIcon}>
          {/* <MaterialCommunityIcons name={(icon as any) || 'help-circle'} size={20} color={COLORS.primary} /> */}
        </View>
        <View>
          <Text style={styles.chatHeaderTitle}>{dept || "Department"}</Text>
          <Text style={styles.chatHeaderSub}>AI Assistant</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.chatScrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg) => {
            const isUser = msg.sender === "user";

            return (
              <View
                key={msg.id}
                style={[
                  styles.messageRow,
                  isUser ? styles.messageRowReverse : styles.messageRowLeft,
                ]}
              >
                {/* Avatar */}
                <View style={styles.avatarWrapper}>
                  {!isUser ? (
                    <Image
                      source={{
                        uri: "https://images.unsplash.com/photo-1614583224978-f05ce51ef5fa?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=100&h=100",
                      }}
                      style={styles.aiAvatar}
                    />
                  ) : (
                    <View style={styles.userAvatar}>
                      {/* <Feather name="user" size={16} color={COLORS.textGray} /> */}
                    </View>
                  )}
                </View>

                {/* Chat Bubble */}
                <View
                  style={[
                    styles.messageBubble,
                    isUser ? styles.userBubble : styles.aiBubble,
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      isUser && styles.userMessageText,
                    ]}
                  >
                    {msg.text}
                  </Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputArea}>
          {/* Text Input Container (White Clay Card) */}
          <View style={[styles.textInputWrapper, CLAY_STYLE]}>
            <TextInput
              placeholder="Ask me anything..."
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={handleSend}
              returnKeyType="send"
              style={styles.textInput}
              placeholderTextColor={COLORS.textGray}
            />

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleSend}
              style={[
                styles.sendButton,
                { opacity: inputText.length > 0 ? 1 : 0.5 }, // Dynamic opacity from Figma
              ]}
            >
              {/* <Feather name="send" size={16} color={COLORS.white} style={{ marginLeft: -2 }} /> */}
            </TouchableOpacity>
          </View>

          {/* Floating Voice Button (Changes on Recording State) */}
          {/* <TouchableOpacity 
            activeOpacity={0.8}
            onPress={() => setIsRecording(!isRecording)}
            style={[
              styles.micButton, 
              isRecording ? styles.micButtonRecording : styles.micButtonNormal
            ]}
          >
            <Feather 
              name="mic" 
              size={24} 
              color={isRecording ? COLORS.primary : COLORS.white} 
            />
          </TouchableOpacity> */}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const COLORS = {
  background: "#F8F9FA", // Figma white variant bg
  primary: "#5E2B97", // Figma purple variant
  primaryLight: "#7A3CC7",
  textDark: "#1E293B", // Figma slate-800
  textGray: "#94A3B8",
  white: "#FFFFFF",
  userChat: "#FFC107", // Figma yellow variant
  userChatText: "#5E2B97", // Figma yellow text color
  mint: "#A7F3D0", // Figma mint variant
  clayShadow: "#A3B1C6", // rgba(163,177,198)
};
const CLAY_STYLE = {
  backgroundColor: COLORS.white,
  borderRadius: 32, // Translated from rounded-[32px]
  shadowColor: COLORS.clayShadow,
  shadowOffset: { width: 8, height: 8 }, // from 8px 8px
  shadowOpacity: 0.25, // from rgba(163,177,198,0.25)
  shadowRadius: 16, // from 16px blur
  elevation: 8,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Header styles
  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(226, 232, 240, 0.5)",
    zIndex: 10,
  },
  chatHeaderIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#F3E8FF", // purple-100
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  chatHeaderTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.textDark,
    lineHeight: 18,
  },
  chatHeaderSub: {
    fontSize: 10,
    color: COLORS.textGray,
    fontWeight: "500",
  },

  // Chat Area
  chatScrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 120, // Space for the floating input
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 20,
    maxWidth: "85%",
  },
  messageRowLeft: {
    alignSelf: "flex-start",
  },
  messageRowReverse: {
    flexDirection: "row-reverse",
    alignSelf: "flex-end",
  },

  // Avatars
  avatarWrapper: {
    marginBottom: 4,
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: "#F3E8FF",
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginLeft: 12,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.white,
  },

  // Bubbles
  messageBubble: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 28,
  },
  aiBubble: {
    ...CLAY_STYLE, // Your exact Figma white clay styling
    borderBottomLeftRadius: 10, // Figma asymmetrical radius
    maxWidth: "80%",
    alignSelf: "flex-end",
    padding: 12,
  },
  userBubble: {
    backgroundColor: COLORS.userChat,
    borderBottomRightRadius: 10,
    // Figma yellow shadow translated
    shadowColor: COLORS.userChat,
    shadowOffset: { width: 8, height: 8 },
    maxWidth: "80%",
    alignSelf: "flex-end",
    padding: 12,
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 5,
  },
  messageText: {
    fontSize: 15,
    color: "#334155", // slate-700
    lineHeight: 22,
    fontWeight: "500",
  },
  userMessageText: {
    color: COLORS.userChatText, // Text inside yellow bubble is purple
    fontWeight: "600",
  },

  // Input Area
  inputArea: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: Platform.OS === "ios" ? 32 : 24,
    backgroundColor: "transparent",
    alignItems: "center",
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
  textInputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 32,
    paddingLeft: 20,
    paddingRight: 8,
    height: 64, // matched to h-16
    marginRight: 12,
    borderWidth: 1,
    borderColor: COLORS.white,
  },
  textInput: {
    flex: 1,
    height: "100%",
    fontSize: 15,
    fontWeight: "500",
    color: "#334155",
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  // Floating Mic Button
  micButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  micButtonNormal: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  micButtonRecording: {
    backgroundColor: COLORS.mint,
    borderWidth: 2,
    borderColor: COLORS.white,
    shadowColor: COLORS.mint,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
});
