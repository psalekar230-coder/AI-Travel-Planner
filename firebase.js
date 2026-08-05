// Import the core Firebase SDK functions
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// Import the Firebase AI Logic SDK
import { getAiLogic, getModel } from "firebase/ai-logic"; 

// Your web app's Firebase configuration from your console
const firebaseConfig = {
  apiKey: "AIzaSyChI2g8o1gtemonxymYP1VgFhupQjZVPy4",
  authDomain: "studentdata-60469.firebaseapp.com",
  databaseURL: "https://firebasedatabase.app",
  projectId: "studentdata-60469",
  storageBucket: "://appspot.com",
  messagingSenderId: "72935339972",
  appId: "1:72935339972:web:7cd5f64ad74060f01fe191",
  measurementId: "G-11NY19JH4L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase AI Logic
const aiLogic = getAiLogic(app);

// Helper function to call your AI model (e.g., Gemini 2.5 Flash)
export async function generateAiResponse(userPrompt) {
  try {
    // Fetches the secure client-side model instance configured in your console
    const model = getModel(aiLogic, "gemini-2.5-flash");
    const result = await model.generateContent(userPrompt);
    return result.response.text();
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
}
