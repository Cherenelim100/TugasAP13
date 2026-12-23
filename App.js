
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';

const moods = [
  { id: '1', name: 'Happy', emoji: '😊', color: '#F9DFA5', message: 'Keep smiling! Enjoy your beautiful day.' },
  { id: '2', name: 'Neutral', emoji: '😐', color: '#DCE4E8', message: 'It is okay to have an ordinary day.' },
  { id: '3', name: 'Sad', emoji: '😢', color: '#C9D8F0', message: 'It is okay not to be okay. Take your time.' },
  { id: '4', name: 'Angry', emoji: '😠', color: '#F3C5C0', message: 'Take a deep breath. Give yourself some space.' },
  { id: '5', name: 'Tired', emoji: '😴', color: '#D8CBEF', message: 'You deserve some rest. Take it easy!' },
];

export default function App() {
  // STATE
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [days, setDays] = useState(0);
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [showStats, setShowStats] = useState(true);

  // THEME
  const theme = darkMode
    ? {
        background: '#24212B',
        card: '#36313F',
        text: '#FFFFFF',
        secondary: '#BDB5C8',
        primary: '#C28EAA',
        input: '#45404E',
      }
    : {
        background: '#F7F1EB',
        card: '#FFFFFF',
        text: '#302B35',
        secondary: '#887C7C',
        primary: '#B98278',
        input: '#F8F5F2',
      };

  // EVENT HANDLER: SELECT MOOD
  const handleSelectMood = (mood) => {
    setSelectedMood(mood);
  };

  // EVENT HANDLER: SAVE MOOD
  const handleSubmit = () => {
    if (!selectedMood) {
      return;
    }

    const newEntry = {
      id: Date.now().toString(),
      mood: selectedMood,
      note: note.trim(),
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setHistory((previousHistory) => [newEntry, ...previousHistory]);
    setDays((previousDays) => previousDays + 1);
    setSelectedMood(null);
    setNote('');
  };

  // EVENT HANDLER: RESET
  const handleReset = () => {
    setSelectedMood(null);
    setNote('');
    setDays(0);
    setHistory([]);
    setShowStats(true);
  };

  // EVENT HANDLER: DARK MODE
  const handleDarkMode = () => {
    setDarkMode((previousMode) => !previousMode);
  };

  // STATISTICS
  const getMoodPercentage = (moodName) => {
    if (history.length === 0) return 0;

    const total = history.filter(
      (item) => item.mood.name === moodName
    ).length;

    return Math.round((total / history.length) * 100);
  };

  // HISTORY ITEM
  const renderHistoryItem = ({ item }) => (
    <View style={[styles.historyCard, { backgroundColor: theme.card }]}>
      <View style={styles.historyEmoji}>
        <Text style={styles.emoji}>{item.mood.emoji}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={[styles.historyMood, { color: theme.text }]}>
          {item.mood.name}
        </Text>
        <Text style={[styles.historyDate, { color: theme.secondary }]}>
          {item.date}
        </Text>
        {item.note !== '' && (
          <Text style={[styles.historyNote, { color: theme.secondary }]}>
            {item.note}
          </Text>
        )}
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={darkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.appName, { color: theme.text }]}>
              MyMood.
            </Text>
            <Text style={[styles.subtitle, { color: theme.secondary }]}>
              YOUR DAILY MOOD JOURNAL
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.themeButton, { backgroundColor: theme.card }]}
            onPress={handleDarkMode}
          >
            <Text style={{ fontSize: 22 }}>
              {darkMode ? '☀️' : '🌙'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* GREETING */}
        <View style={styles.greeting}>
          <Text style={[styles.greetingTitle, { color: theme.text }]}>
            How are you feeling?
          </Text>
          <Text style={[styles.greetingText, { color: theme.secondary }]}>
            Take a moment for yourself today.
          </Text>
        </View>

        {/* MOOD SELECTION */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Choose your mood
          </Text>

          <View style={styles.moodContainer}>
            {moods.map((mood) => (
              <TouchableOpacity
                key={mood.id}
                onPress={() => handleSelectMood(mood)}
                style={[
                  styles.moodCard,
                  { backgroundColor: theme.card },
                  selectedMood?.id === mood.id && {
                    backgroundColor: mood.color,
                    borderColor: theme.primary,
                    borderWidth: 2,
                  },
                ]}
              >
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                <Text
                  style={[
                    styles.moodName,
                    { color: theme.text },
                    selectedMood?.id === mood.id && { fontWeight: 'bold' },
                  ]}
                >
                  {mood.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* CONDITIONAL RENDERING: TERNARY */}
          {selectedMood ? (
            <View style={[styles.feedback, { backgroundColor: theme.card }]}>
              <Text style={{ fontSize: 25 }}>
                {selectedMood.emoji}
              </Text>
              <Text style={[styles.feedbackText, { color: theme.text }]}>
                {selectedMood.message}
              </Text>
            </View>
          ) : (
            <Text style={[styles.hint, { color: theme.secondary }]}>
              Select a mood to continue.
            </Text>
          )}
        </View>

        {/* NOTE INPUT */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Today's note
          </Text>

          <TextInput
            style={[
              styles.noteInput,
              {
                backgroundColor: theme.input,
                color: theme.text,
                borderColor: theme.card,
              },
            ]}
            placeholder="Write something about your day..."
            placeholderTextColor={theme.secondary}
            value={note}
            onChangeText={setNote}
            maxLength={100}
            multiline
          />

          <Text style={[styles.characterCount, { color: theme.secondary }]}>
            {note.length}/100 characters
          </Text>

          {/* SUBMIT BUTTON */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              { backgroundColor: theme.primary },
              !selectedMood && { opacity: 0.5 },
            ]}
            onPress={handleSubmit}
            disabled={!selectedMood}
          >
            <Text style={styles.submitText}>
              Save My Mood
            </Text>
          </TouchableOpacity>
        </View>

        {/* COUNTER */}
        <View style={[styles.counterCard, { backgroundColor: theme.card }]}>
          <Text style={styles.counterEmoji}>📅</Text>
          <View>
            <Text style={[styles.counterNumber, { color: theme.text }]}>
              {days} Days
            </Text>
            <Text style={[styles.counterLabel, { color: theme.secondary }]}>
              Total mood entries recorded
            </Text>
          </View>
        </View>

        {/* STATISTICS */}
        {history.length > 0 && (
          <View style={styles.section}>
            <TouchableOpacity
              onPress={() => setShowStats((previous) => !previous)}
              style={styles.statsHeader}
            >
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Mood Statistics
              </Text>
              <Text style={{ color: theme.primary, fontWeight: 'bold' }}>
                {showStats ? 'Hide −' : 'Show +'}
              </Text>
            </TouchableOpacity>

            {showStats && moods.map((mood) => {
              const percentage = getMoodPercentage(mood.name);

              return (
                <View key={mood.id} style={styles.statItem}>
                  <View style={styles.statLabel}>
                    <Text style={{ fontSize: 18 }}>
                      {mood.emoji}
                    </Text>
                    <Text style={[styles.statName, { color: theme.text }]}>
                      {mood.name}
                    </Text>
                    <Text style={[styles.statPercentage, { color: theme.secondary }]}>
                      {percentage}%
                    </Text>
                  </View>

                  <View style={[styles.progressBackground, { backgroundColor: theme.card }]}>
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${percentage}%`,
                          backgroundColor: mood.color,
                        },
                      ]}
                    />
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* MOOD HISTORY */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Mood History
          </Text>

          {history.length === 0 ? (
            <View style={[styles.emptyCard, { backgroundColor: theme.card }]}>
              <Text style={{ fontSize: 35 }}>📖</Text>
              <Text style={[styles.emptyTitle, { color: theme.text }]}>
                No entries yet
              </Text>
              <Text style={[styles.emptyText, { color: theme.secondary }]}>
                Your mood journey starts today!
              </Text>
            </View>
          ) : (
            <FlatList
              data={history}
              renderItem={renderHistoryItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          )}
        </View>

        {/* RESET BUTTON: CONDITIONAL RENDERING */}
        {days > 0 && (
          <TouchableOpacity
            style={styles.resetButton}
            onPress={handleReset}
          >
            <Text style={styles.resetText}>
              ↻ Reset All Data
            </Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.footer, { color: theme.secondary }]}>
          Made with ♡ for your mental wellness
        </Text>

      </ScrollView>
    </View>
  );
}

// STYLESHEET
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appName: {
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 3,
  },
  themeButton: {
    width: 45,
    height: 45,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
  },
  greeting: {
    marginTop: 35,
    marginBottom: 25,
  },
  greetingTitle: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  greetingText: {
    fontSize: 13,
    marginTop: 7,
  },
  section: {
    marginBottom: 27,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  moodCard: {
    width: '30%',
    minHeight: 105,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 2,
    paddingVertical: 12,
  },
  moodEmoji: {
    fontSize: 32,
  },
  moodName: {
    fontSize: 12,
    marginTop: 7,
  },
  feedback: {
    marginTop: 17,
    padding: 15,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  feedbackText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
  },
  hint: {
    marginTop: 15,
    fontSize: 12,
    textAlign: 'center',
  },
  noteInput: {
    minHeight: 95,
    borderRadius: 14,
    padding: 15,
    textAlignVertical: 'top',
    borderWidth: 1,
    fontSize: 14,
  },
  characterCount: {
    textAlign: 'right',
    fontSize: 11,
    marginTop: 7,
  },
  submitButton: {
    marginTop: 15,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 3,
  },
  submitText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  counterCard: {
    borderRadius: 17,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginBottom: 28,
    elevation: 2,
  },
  counterEmoji: {
    fontSize: 35,
  },
  counterNumber: {
    fontSize: 21,
    fontWeight: 'bold',
  },
  counterLabel: {
    fontSize: 11,
    marginTop: 4,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    marginBottom: 15,
  },
  statLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 7,
  },
  statName: {
    flex: 1,
    fontSize: 13,
  },
  statPercentage: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressBackground: {
    height: 9,
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
  },
  emptyCard: {
    padding: 25,
    borderRadius: 17,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
  },
  emptyText: {
    fontSize: 12,
    marginTop: 5,
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    gap: 13,
    elevation: 2,
  },
  historyEmoji: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F7F1EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 26,
  },
  historyMood: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  historyDate: {
    fontSize: 11,
    marginTop: 3,
  },
  historyNote: {
    fontSize: 12,
    marginTop: 5,
  },
  resetButton: {
    borderWidth: 1,
    borderColor: '#D68B8B',
    padding: 14,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 5,
  },
  resetText: {
    color: '#D68B8B',
    fontWeight: 'bold',
    fontSize: 13,
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 30,
  },
});
