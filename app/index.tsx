import { View, Text, TouchableOpacity, Animated, Share, ScrollView } from 'react-native';
import React, { useState, useRef } from 'react';

interface Quote {
  text: string;
  author: string;
  category: string;
}

const quotes: Quote[] = [
  { text: "The greatest weapon in the hands of the oppressor is the mind of the oppressed.", author: "Steve Biko", category: "Freedom" },
  { text: "Don't just be another man's follower. Lead by example and people will follow you.", author: "Fela Kuti", category: "Leadership" },
  { text: "The opposite of courage in our society is not cowardice, it is conformity.", author: "Chinua Achebe", category: "Courage" },
  { text: "Until the lions have their own historians, the history of the hunt will always glorify the hunter.", author: "Chinua Achebe", category: "Wisdom" },
  { text: "Democracy is not a spectator sport, it is a participatory event.", author: "Wole Soyinka", category: "Leadership" },
  { text: "A tiger does not proclaim its tigritude, it acts.", author: "Wole Soyinka", category: "Action" },
  { text: "The future belongs to those who prepare for it today.", author: "Nnamdi Azikiwe", category: "Future" },
  { text: "No condition is permanent.", author: "Fela Kuti", category: "Hope" },
  { text: "Show me a man who is not a slave, and I will show you a man who is a master.", author: "Ken Saro-Wiwa", category: "Freedom" },
  { text: "The youth of today are the leaders of tomorrow.", author: "Obafemi Awolowo", category: "Future" },
  { text: "Service to humanity is the best work of life.", author: "Murtala Mohammed", category: "Service" },
  { text: "We must act now to ensure a better tomorrow for our children.", author: "Gani Fawehinmi", category: "Action" },
  { text: "Education is the most powerful weapon which you can use to change the world.", author: "Tai Solarin", category: "Wisdom" },
  { text: "A nation that destroys its soils destroys itself.", author: "Bola Ige", category: "Leadership" },
  { text: "The mind is like a parachute, it works best when it is open.", author: "Funmilayo Ransome-Kuti", category: "Wisdom" },
  { text: "It is better to die standing than to live on your knees.", author: "Herbert Macaulay", category: "Courage" },
  { text: "Unity in diversity is Nigeria's strength.", author: "Ahmadu Bello", category: "Hope" },
  { text: "We cannot afford to fail this generation.", author: "Dora Akunyili", category: "Service" },
];

const categories = ["All", "Freedom", "Leadership", "Courage", "Wisdom", "Action", "Future", "Hope", "Service"];

const bgColors = ['#1a1a2e', '#2d1b69', '#1e3a5f', '#1a4d2e', '#4a1a3d'];

const Index = () => {
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [bgColor, setBgColor] = useState(bgColors[0]);
  const [lastQuoteText, setLastQuoteText] = useState(quotes[0].text);
  
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const animateQuote = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const generateRandomQuote = () => {
    const filteredQuotes = selectedCategory === "All" 
      ? quotes 
      : quotes.filter(q => q.category === selectedCategory);
    
    if (filteredQuotes.length <= 1) {
      return;
    }

    let newQuote;
    do {
      const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
      newQuote = filteredQuotes[randomIndex];
    } while (newQuote.text === lastQuoteText);
    
    setCurrentQuote(newQuote);
    setLastQuoteText(newQuote.text);
    
    const randomBg = bgColors[Math.floor(Math.random() * bgColors.length)];
    setBgColor(randomBg);
    
    animateQuote();
  };

  const shareQuote = async () => {
    try {
      await Share.share({
        message: `"${currentQuote.text}" - ${currentQuote.author}`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: bgColor }}>
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1, padding: 20, paddingTop: 60, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#eee', textAlign: 'center', marginBottom: 30 }}>
          Niger Legends Quotes
        </Text>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginBottom: 20 }}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={{
                backgroundColor: selectedCategory === cat ? '#e94560' : '#16213e',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 15,
                margin: 4,
              }}
            >
              <Text style={{ color: '#fff', fontSize: 11, fontWeight: '600' }}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Animated.View style={{ 
          opacity: fadeAnim,
          backgroundColor: 'rgba(22, 33, 62, 0.8)', 
          padding: 20, 
          borderRadius: 15, 
          marginBottom: 20,
          borderLeftWidth: 4,
          borderLeftColor: '#e94560',
          minHeight: 200,
        }}>
          <Text style={{ fontSize: 10, color: '#e94560', marginBottom: 12, fontWeight: '700', letterSpacing: 1 }}>
            {currentQuote.category.toUpperCase()}
          </Text>
          
          <Text style={{ fontSize: 18, color: '#eee', textAlign: 'center', marginBottom: 15, lineHeight: 26, fontStyle: 'italic' }}>
            "{currentQuote.text}"
          </Text>
          
          <Text style={{ fontSize: 14, color: '#888', textAlign: 'right', fontWeight: '600' }}>
            {currentQuote.author}
          </Text>
        </Animated.View>

        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 20, gap: 15 }}>
          <TouchableOpacity 
            style={{ 
              backgroundColor: '#e94560', 
              paddingVertical: 14, 
              paddingHorizontal: 30, 
              borderRadius: 25,
              shadowColor: '#e94560',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.4,
              shadowRadius: 5,
              elevation: 8,
            }}
            onPress={generateRandomQuote}
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>
              New Quote
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={shareQuote}
            style={{ 
              backgroundColor: '#16213e',
              padding: 12, 
              borderRadius: 50,
              width: 50,
              height: 50,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 18, color: '#fff' }}>↗</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Index;