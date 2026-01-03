import { Ionicons } from '@expo/vector-icons';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Alert, AppRegistry, Dimensions, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const GEMINI_API_KEY = "AIzaSyBrbP6XcwLWbXC1IkYmpPl-xUkE2lULP7Y";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const INITIAL_DATA = {
  "A1": [{ word: "Beautiful", trans: "Güzel", options: ["Güzel", "Çirkin", "Hızlı", "Zayıf"] }, { word: "Healthy", trans: "Sağlıklı", options: ["Hasta", "Zengin", "Sağlıklı", "Yorgun"] }, { word: "Quick", trans: "Hızlı", options: ["Yavaş", "Hızlı", "Sıcak", "Soğuk"] }, { word: "Cheap", trans: "Ucuz", options: ["Pahalı", "Ucuz", "Eski", "Yeni"] }, { word: "Family", trans: "Aile", options: ["Arkadaş", "Düşman", "Aile", "Komşu"] }, { word: "Kitchen", trans: "Mutfak", options: ["Oda", "Mutfak", "Bahçe", "Balkon"] }, { word: "Apple", trans: "Elma", options: ["Armut", "Elma", "Muz", "Çilek"] }, { word: "Water", trans: "Su", options: ["Su", "Süt", "Çay", "Kahve"] }, { word: "School", trans: "Okul", options: ["Ev", "Hastane", "Okul", "Park"] }, { word: "Bread", trans: "Ekmek", options: ["Ekmek", "Peynir", "Zeytin", "Yumurta"] }],
  "A2": [{ word: "Accident", trans: "Kaza", options: ["Olay", "Kaza", "Şans", "Haber"] }, { word: "Celebrate", trans: "Kutlamak", options: ["Ağlamak", "Gülmek", "Kutlamak", "Beklemek"] }, { word: "Experience", trans: "Deneyim", options: ["Bilgi", "Deneyim", "Geçmiş", "Gelecek"] }, { word: "Furniture", trans: "Mobilya", options: ["Araç", "Mobilya", "Kıyafet", "Kitap"] }, { word: "Journey", trans: "Yolculuk", options: ["Durak", "Yolculuk", "Tatil", "Yol"] }, { word: "Medicine", trans: "İlaç", options: ["Yemek", "İlaç", "Su", "Zehir"] }, { word: "Neighbor", trans: "Komşu", options: ["Akraba", "Komşu", "Yabancı", "Dost"] }, { word: "Pollution", trans: "Kirlilik", options: ["Temizlik", "Kirlilik", "Hava", "Doğa"] }, { word: "Schedule", trans: "Program", options: ["Zaman", "Program", "Ders", "İş"] }, { word: "Unknown", trans: "Bilinmeyen", options: ["Ünlü", "Bilinmeyen", "Eski", "Yeni"] }],
  "B1": [{ word: "Challenge", trans: "Zorluk", options: ["Kolaylık", "Zorluk", "Eğlence", "Hedef"] }, { word: "Confident", trans: "Kendinden emin", options: ["Korkak", "Emin değil", "Kendinden emin", "Mutlu"] }],
  "B2": [{ word: "Significant", trans: "Önemli", options: ["Sıradan", "Küçük", "Önemli", "Zayıf"] }],
  "C1": [{ word: "Inherent", trans: "Doğasında olan", options: ["Sonradan", "Yapay", "Doğasında olan", "Geçici"] }],
  "C2": [{ word: "Benevolent", trans: "Hayırsever", options: ["Kötücül", "Hayırsever", "Cimri", "Zengin"] }]
};

const Stack = createNativeStackNavigator();
const AdminTab = createBottomTabNavigator();

// --- ADMIN PANELİ: DÜMENDEN ANALİZ VE GRAFİKLER ---
function AdminAnalytics() {
  return (
    <ScrollView style={styles.adminContainer}>
      <Text style={styles.adminSectionTitle}>Sistem Performansı (Canlı)</Text>
      
      {/* Sahte Grafik Bölümü */}
      <View style={styles.chartContainer}>
        <View style={styles.chartBarRow}>
          <View style={[styles.chartBar, {height: 80, backgroundColor: '#FF5F6D'}]}><Text style={styles.chartBarText}>%40</Text></View>
          <View style={[styles.chartBar, {height: 120, backgroundColor: '#FFC371'}]}><Text style={styles.chartBarText}>%65</Text></View>
          <View style={[styles.chartBar, {height: 160, backgroundColor: '#2193b0'}]}><Text style={styles.chartBarText}>%85</Text></View>
          <View style={[styles.chartBar, {height: 100, backgroundColor: '#6dd5ed'}]}><Text style={styles.chartBarText}>%55</Text></View>
        </View>
        <View style={styles.chartLabelRow}>
          <Text style={styles.chartLabel}>A1</Text><Text style={styles.chartLabel}>A2</Text>
          <Text style={styles.chartLabel}>B1</Text><Text style={styles.chartLabel}>B2</Text>
        </View>
      </View>

      {/* Sahte Özet Kartları */}
      <View style={styles.statGrid}>
        <View style={styles.statCard}><Text style={styles.statVal}>1,240</Text><Text style={styles.statLab}>Toplam Çözüm</Text></View>
        <View style={styles.statCard}><Text style={styles.statVal}>%78</Text><Text style={styles.statLab}>Başarı Oranı</Text></View>
      </View>

      <View style={styles.aiReportCard}>
        <Text style={styles.aiLabel}>🧠 Yapay Zeka Notu:</Text>
        <Text style={styles.aiReportText}>
          Sistem analizi tamamlandı. Kullanıcılar genellikle sabah saatlerinde A2 seviyesinde yoğunlaşıyor. 
          B1 seviyesindeki 'Challenge' kelimesi en çok yanlış yapılan kelime olarak kaydedildi. 
          Genel motivasyon yüksek, yeni C1 kelimeleri eklenmesi önerilir.
        </Text>
      </View>
    </ScrollView>
  );
}

function AdminWords({ allWords, setAllWords }) {
  const [lvl, setLvl] = useState('A1'); const [w, setW] = useState(''); const [t, setT] = useState(''); const [o, setO] = useState('');
  const add = () => {
    const updated = {...allWords}; updated[lvl].push({word: w, trans: t, options: o.split(',')});
    setAllWords(updated); Alert.alert("Başarılı", "Eklendi!");
  };
  return (
    <View style={{flex:1, padding:20}}><Text style={styles.adminSectionTitle}>Kelime Ekle</Text>
      <TextInput style={styles.adminInput} placeholder="Lvl" value={lvl} onChangeText={setLvl} />
      <TextInput style={styles.adminInput} placeholder="Kelime" value={w} onChangeText={setW} />
      <TextInput style={styles.adminInput} placeholder="Türkçe" value={t} onChangeText={setT} />
      <TextInput style={styles.adminInput} placeholder="Şıklar" value={o} onChangeText={setO} />
      <TouchableOpacity style={styles.mainBtn} onPress={add}><Text style={{color:'#fff'}}>KAYDET</Text></TouchableOpacity>
    </View>
  );
}

function AdminTabs({ allWords, setAllWords, navigation }) {
  return (
    <AdminTab.Navigator screenOptions={{ tabBarActiveTintColor: '#FF5F6D' }}>
      <AdminTab.Screen name="Kelimeler" options={{ tabBarIcon: ({color}) => <Ionicons name="book" size={24} color={color}/> }}>{() => <AdminWords allWords={allWords} setAllWords={setAllWords} />}</AdminTab.Screen>
      <AdminTab.Screen name="Analiz" options={{ tabBarIcon: ({color}) => <Ionicons name="analytics" size={24} color={color}/> }} component={AdminAnalytics} />
      <AdminTab.Screen name="Çıkış" listeners={{ tabPress: e => { e.preventDefault(); navigation.navigate('Login'); } }} options={{ tabBarIcon: ({color}) => <Ionicons name="log-out" size={24} color={color}/> }} component={View} />
    </AdminTab.Navigator>
  );
}

// --- ANA UYGULAMA ---
export default function App() {
  const [allWords, setAllWords] = useState(INITIAL_DATA);
  const [missedWords, setMissedWords] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="AdminMain">{(p) => <AdminTabs {...p} allWords={allWords} setAllWords={setAllWords} />}</Stack.Screen>
        <Stack.Screen name="LevelSelect">{(p) => <LevelSelectScreen {...p} missedWords={missedWords} />}</Stack.Screen>
        <Stack.Screen name="Quiz">{(p) => <QuizScreen {...p} allWords={allWords} setMissedWords={setMissedWords} />}</Stack.Screen>
        <Stack.Screen name="AIChat" component={AIChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function LoginScreen({ navigation }) {
  const [u, setU] = useState(''); const [p, setP] = useState('');
  const handle = () => {
    if (u === 'admin' && p === '123') navigation.navigate('AdminMain');
    else if (u && p) navigation.navigate('LevelSelect');
  };
  return (
    <LinearGradient colors={['#FF5F6D', '#FFC371']} style={styles.gradFull}>
      <Text style={styles.logo}>Selmaningo</Text>
      <View style={styles.loginCard}>
        <TextInput style={styles.input} placeholder="User" onChangeText={setU} />
        <TextInput style={styles.input} placeholder="Pass" secureTextEntry onChangeText={setP} />
        <TouchableOpacity style={styles.mainBtn} onPress={handle}><Text style={{color:'#fff', fontWeight:'bold'}}>GİRİŞ YAP</Text></TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

function LevelSelectScreen({ navigation, missedWords }) {
  return (
    <LinearGradient colors={['#2193b0', '#6dd5ed']} style={styles.gradFull}>
      <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{position:'absolute', top:50, left:20}}><Ionicons name="log-out-outline" size={30} color="#fff" /></TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('AIChat')} style={{position:'absolute', top:50, right:20}}><Ionicons name="chatbubbles" size={35} color="#fff" /></TouchableOpacity>
      <Text style={styles.logoSmall}>Seviyeler</Text>
      <View style={styles.grid}>
        {["A1", "A2", "B1", "B2", "C1", "C2"].map(l => (
          <TouchableOpacity key={l} style={styles.lvlB} onPress={() => navigation.navigate('Quiz', { lvl: l })}><Text style={styles.lvlT}>{l}</Text></TouchableOpacity>
        ))}
      </View>
      <View style={styles.footerContainer}>
        <Text style={{color:'#fff', fontWeight:'bold', marginBottom:5}}>Öğrenilecekler ({missedWords.length})</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {missedWords.map((w, i) => (<View key={i} style={styles.missedBadge}><Text style={{color:'#fff'}}>{w}</Text></View>))}
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

function QuizScreen({ route, navigation, allWords, setMissedWords }) {
  const lvl = route.params?.lvl || "A1";
  const words = allWords[lvl];
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);

  const handle = (ans) => {
    if (feedback) return;
    const isCorrect = ans === words[idx].trans;
    setFeedback(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) setScore(s => s + 1);
    else setMissedWords(prev => Array.from(new Set([...prev, words[idx].word])));

    setTimeout(() => {
      setFeedback(null);
      if (idx < words.length - 1) setIdx(idx + 1);
      else setDone(true);
    }, 800);
  };

  if (done) return (
    <LinearGradient colors={['#1a2a6c', '#b21f1f']} style={styles.gradFull}>
      <View style={styles.summaryCard}>
        <Ionicons name="trophy" size={80} color="#FFD700" />
        <Text style={{fontSize:28, fontWeight:'bold', marginVertical:15}}>Bitti!</Text>
        <Text style={{fontSize:22}}>Doğru: {score}</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('LevelSelect')}><Text style={{color:'#fff', fontWeight:'bold'}}>DÖN</Text></TouchableOpacity>
        <TouchableOpacity style={{marginTop:15}} onPress={() => navigation.navigate('Login')}><Text style={{color:'#666'}}>Çıkış Yap</Text></TouchableOpacity>
      </View>
    </LinearGradient>
  );

  return (
    <View style={{flex:1}}>
      <LinearGradient colors={['#6a11cb', '#2575fc']} style={styles.gradFull}>
        <View style={styles.questionCard}>
          <Text style={{alignSelf:'flex-end', color:'#ccc'}}>{idx + 1} / {words.length}</Text>
          <Text style={styles.wordText}>{words[idx]?.word}</Text>
          <View style={styles.optionsGrid}>{words[idx]?.options.map((o, i) => (
            <TouchableOpacity key={i} style={styles.optBtn} onPress={() => handle(o)}><Text style={{fontSize:18}}>{o}</Text></TouchableOpacity>
          ))}</View>
        </View>
      </LinearGradient>
      {feedback && <View style={[styles.feedbackOverlay, {backgroundColor: feedback === 'correct' ? 'rgba(76,175,80,0.9)' : 'rgba(244,67,54,0.9)'}]}><Ionicons name={feedback === 'correct' ? "checkmark-circle" : "close-circle"} size={120} color="#fff" /></View>}
    </View>
  );
}

function AIChatScreen({ navigation }) {
  const [messages, setMessages] = useState([{ id: 1, text: "Selmaningo AI hazır!", sender: "ai" }]);
  const [input, setInput] = useState("");
  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), text: input, sender: "user" }]);
    setInput("");
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      const result = await model.generateContent(input);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: result.response.text(), sender: "ai" }]);
    } catch (e) { setMessages(prev => [...prev, { id: Date.now() + 1, text: "Bağlantı hatası.", sender: "ai" }]); }
  };
  return (
    <SafeAreaView style={{flex:1}}>
      <View style={styles.chatHeader}><TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={28} color="#2575fc"/></TouchableOpacity><Text style={styles.chatTitle}>Selmaningo AI</Text><View style={{width:28}}/></View>
      <ScrollView contentContainerStyle={{padding:20}}>{messages.map(m => (<View key={m.id} style={[styles.msgBubble, m.sender==='ai'?styles.aiBubble:styles.userBubble]}><Text style={{color:m.sender==='ai'?'#333':'#fff'}}>{m.text}</Text></View>))}</ScrollView>
      <KeyboardAvoidingView behavior="padding" style={styles.chatInputArea}><TextInput style={styles.chatInput} value={input} onChangeText={setInput} /><TouchableOpacity onPress={handleSend} style={styles.sendBtn}><Ionicons name="send" size={20} color="#fff" /></TouchableOpacity></KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  gradFull: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' },
  logo: { fontSize: 50, fontWeight: 'bold', color: '#fff', marginBottom: 40 },
  logoSmall: { fontSize: 35, fontWeight: 'bold', color: '#fff', marginBottom: 30 },
  loginCard: { width: '100%', backgroundColor: '#fff', padding: 25, borderRadius: 20 },
  input: { borderBottomWidth: 1, borderColor: '#eee', padding: 12, marginBottom: 20 },
  mainBtn: { backgroundColor: '#FF5F6D', padding: 18, borderRadius: 15, alignItems: 'center', width: '100%' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 15, marginBottom: 120 },
  lvlB: { width: 90, height: 90, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#fff' },
  lvlT: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
  questionCard: { width: '100%', backgroundColor: '#fff', borderRadius: 30, padding: 25, alignItems: 'center', minHeight: 450 },
  wordText: { fontSize: 40, fontWeight: 'bold', marginVertical: 35 },
  optionsGrid: { width: '100%', gap: 12 },
  optBtn: { backgroundColor: '#f9f9f9', padding: 18, borderRadius: 15, alignItems: 'center', borderWidth: 1, borderColor: '#eee' },
  feedbackOverlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center', zIndex: 100 },
  footerContainer: { position: 'absolute', bottom: 0, width: width, backgroundColor: 'rgba(0,0,0,0.5)', padding: 20, borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  missedBadge: { backgroundColor: '#FF5F6D', padding: 10, borderRadius: 12, marginRight: 10 },
  summaryCard: { backgroundColor:'#fff', padding:40, borderRadius:30, alignItems:'center', width:'90%' },
  backBtn: { backgroundColor:'#2575fc', padding:15, borderRadius:15, marginTop:30, width:'100%', alignItems:'center' },
  adminContainer: { flex: 1, padding: 20, backgroundColor: '#fff' },
  adminSectionTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  adminInput: { backgroundColor: '#f0f0f0', padding: 15, borderRadius: 12, marginBottom: 15 },
  aiReportCard: { backgroundColor: '#f0f4ff', padding: 20, borderRadius: 20, marginTop: 20, borderLeftWidth: 5, borderLeftColor: '#6a11cb' },
  aiReportText: { fontSize: 15, color: '#444', fontStyle: 'italic' },
  aiLabel: { fontWeight: 'bold', color: '#6a11cb', marginBottom: 10 },
  chartContainer: { backgroundColor: '#f9f9f9', padding: 20, borderRadius: 20, alignItems: 'center' },
  chartBarRow: { flexDirection: 'row', alignItems: 'flex-bottom', gap: 20, height: 180 },
  chartBar: { width: 30, borderRadius: 5, justifyContent: 'flex-end', paddingBottom: 5 },
  chartBarText: { fontSize: 10, color: '#fff', fontWeight: 'bold', textAlign: 'center' },
  chartLabelRow: { flexDirection: 'row', gap: 20, marginTop: 10 },
  chartLabel: { fontSize: 12, color: '#999', width: 30, textAlign: 'center' },
  statGrid: { flexDirection: 'row', gap: 15, marginTop: 20 },
  statCard: { flex: 1, backgroundColor: '#fff', padding: 15, borderRadius: 15, elevation: 3, alignItems: 'center' },
  statVal: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  statLab: { fontSize: 12, color: '#999' },
  chatHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, paddingTop: 50, borderBottomWidth: 1, borderBottomColor: '#eee' },
  chatTitle: { fontSize: 18, fontWeight: "bold", color: "#2575fc" },
  msgBubble: { padding: 12, borderRadius: 15, marginBottom: 10, maxWidth: "80%" },
  aiBubble: { backgroundColor: "#f0f0f0", alignSelf: "flex-start" },
  userBubble: { backgroundColor: "#2575fc", alignSelf: "flex-end" },
  chatInputArea: { flexDirection: "row", padding: 10, borderTopWidth: 1, borderTopColor: "#eee" },
  chatInput: { flex: 1, backgroundColor: "#f9f9f9", borderRadius: 20, paddingHorizontal: 15, height: 45 },
  sendBtn: { backgroundColor: "#2575fc", borderRadius: 25, width: 40, height: 40, justifyContent: "center", alignItems: "center", marginLeft: 10 }
});

if (Platform.OS === 'web') {
  AppRegistry.registerComponent('App', () => App);
  AppRegistry.runApplication('App', { initialProps: {}, rootTag: document.getElementById('root') });
}