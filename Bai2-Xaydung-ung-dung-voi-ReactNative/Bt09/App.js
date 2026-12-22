
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import DeckCard from './components/DeckCard';
import Flashcard from './components/Flashcard';
import ProgressBar from './components/ProgressBar';
import StudyControls from './components/StudyControls';
import ResultSummary from './components/ResultSummary';
import vocabulary from './data/vocabulary';

const decks = [
  {
    id: 1,
    title: 'Tiếng Anh giao tiếp',
    description: 'Những từ vựng thông dụng hằng ngày',
    icon: '💬',
    color: '#2962FF',
    words: vocabulary,
  },
  {
    id: 2,
    title: 'Du lịch',
    description: 'Từ vựng dành cho những chuyến đi',
    icon: '✈️',
    color: '#00BFA5',
    words: [
      { id: 1, english: 'Airport', vietnamese: 'Sân bay', example: 'I am at the airport.' },
      { id: 2, english: 'Hotel', vietnamese: 'Khách sạn', example: 'This hotel is beautiful.' },
      { id: 3, english: 'Ticket', vietnamese: 'Vé', example: 'I need a ticket.' },
      { id: 4, english: 'Passport', vietnamese: 'Hộ chiếu', example: 'Where is my passport?' },
      { id: 5, english: 'Journey', vietnamese: 'Hành trình', example: 'Have a nice journey!' },
    ],
  },
  {
    id: 3,
    title: 'Công nghệ',
    description: 'Các thuật ngữ công nghệ cơ bản',
    icon: '💻',
    color: '#7C4DFF',
    words: [
      { id: 1, english: 'Computer', vietnamese: 'Máy tính', example: 'I use a computer.' },
      { id: 2, english: 'Software', vietnamese: 'Phần mềm', example: 'This software is useful.' },
      { id: 3, english: 'Internet', vietnamese: 'Mạng Internet', example: 'The internet is fast.' },
      { id: 4, english: 'Keyboard', vietnamese: 'Bàn phím', example: 'My keyboard is new.' },
      { id: 5, english: 'Website', vietnamese: 'Trang web', example: 'I create a website.' },
    ],
  },
];

export default function App() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remembered, setRemembered] = useState([]);
  const [review, setReview] = useState([]);
  const [finished, setFinished] = useState(false);

  const startDeck = (deck) => {
    setSelectedDeck(deck);
    setCurrentIndex(0);
    setRemembered([]);
    setReview([]);
    setFinished(false);
  };

  const resetCard = () => {
    // Flashcard sẽ được làm mới khi đổi thẻ
  };

  const markRemembered = () => {
    const id = selectedDeck.words[currentIndex].id;
    setRemembered((prev) => [...new Set([...prev, id])]);
    setReview((prev) => prev.filter((item) => item !== id));
  };

  const markReview = () => {
    const id = selectedDeck.words[currentIndex].id;
    setReview((prev) => [...new Set([...prev, id])]);
    setRemembered((prev) => prev.filter((item) => item !== id));
  };

  const nextCard = () => {
    if (currentIndex < selectedDeck.words.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setFinished(true);
    }
  };

  const previousCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const backToDecks = () => {
    setSelectedDeck(null);
    setFinished(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F7FC" />

      <View style={styles.header}>
        <Text style={styles.logo}>📚 FlashCard</Text>
        <Text style={styles.headerSub}>Học từ vựng mỗi ngày</Text>
      </View>

      {!selectedDeck ? (
        <ScrollView style={styles.content}>
          <Text style={styles.heading}>Xin chào! 👋</Text>
          <Text style={styles.subheading}>
            Hôm nay bạn muốn học chủ đề nào?
          </Text>

          <Text style={styles.sectionTitle}>BỘ TỪ VỰNG</Text>

          {decks.map((deck) => (
            <DeckCard
              key={deck.id}
              title={deck.title}
              description={deck.description}
              count={deck.words.length}
              icon={deck.icon}
              color={deck.color}
              onPress={() => startDeck(deck)}
            />
          ))}

          <View style={styles.tip}>
            <Text style={styles.tipTitle}>💡 Mẹo học tập</Text>
            <Text style={styles.tipText}>
              Hãy học mỗi ngày một ít để ghi nhớ từ vựng lâu hơn nhé!
            </Text>
          </View>
        </ScrollView>
      ) : finished ? (
        <ScrollView contentContainerStyle={styles.resultContent}>
          <ResultSummary
            remembered={remembered.length}
            review={review.length}
            total={selectedDeck.words.length}
            onRestart={() => startDeck(selectedDeck)}
          />

          <TouchableOpacity
            style={styles.backButton}
            onPress={backToDecks}
          >
            <Text style={styles.backButtonText}>
              ← Chọn bộ từ khác
            </Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <ScrollView style={styles.content}>
          <TouchableOpacity
            onPress={backToDecks}
            style={styles.backLink}
          >
            <Text style={styles.backLinkText}>← Chọn bộ từ khác</Text>
          </TouchableOpacity>

          <Text style={styles.deckTitle}>
            {selectedDeck.title}
          </Text>

          <ProgressBar
            current={currentIndex + 1}
            total={selectedDeck.words.length}
          />

          <Flashcard
            key={`${selectedDeck.id}-${currentIndex}`}
            word={selectedDeck.words[currentIndex]}
          />

          <View style={styles.status}>
            <Text style={styles.statusText}>
              {remembered.includes(selectedDeck.words[currentIndex].id)
                ? '✅ Đã nhớ'
                : review.includes(selectedDeck.words[currentIndex].id)
                ? '📚 Cần ôn tập'
                : '✨ Chưa đánh dấu'}
            </Text>
          </View>

          <StudyControls
            onPrevious={previousCard}
            onNext={nextCard}
            onRemember={markRemembered}
            onReview={markReview}
            isFirst={currentIndex === 0}
            isLast={currentIndex === selectedDeck.words.length - 1}
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  header: {
    paddingHorizontal: 22,
    paddingVertical: 18,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8EDF5',
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2962FF',
  },
  headerSub: {
    fontSize: 13,
    color: '#78909C',
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#263238',
  },
  subheading: {
    fontSize: 15,
    color: '#78909C',
    marginTop: 8,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#78909C',
    letterSpacing: 1,
    marginBottom: 15,
  },
  tip: {
    backgroundColor: '#E8F0FE',
    padding: 18,
    borderRadius: 16,
    marginVertical: 15,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2962FF',
  },
  tipText: {
    fontSize: 13,
    color: '#546E7A',
    marginTop: 8,
    lineHeight: 20,
  },
  backLink: {
    marginBottom: 15,
  },
  backLinkText: {
    color: '#2962FF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  deckTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#263238',
  },
  status: {
    alignItems: 'center',
    marginBottom: 5,
  },
  statusText: {
    color: '#546E7A',
    fontWeight: 'bold',
  },
  resultContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  backButton: {
    backgroundColor: '#E8EAF6',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  backButtonText: {
    color: '#2962FF',
    fontWeight: 'bold',
  },
});
