import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import ResultDisplay from './components/ResultDisplay';
import CurriculumBrowser from './components/CurriculumBrowser';
import { searchWithAI } from './services/geminiService';
import { curriculum, Subject, Chapter, SubChapter, Topic } from './data/curriculum';
import { curriculumTranslations } from './data/curriculum-translations';

interface ActiveTopic {
  subject: Subject;
  chapter: Chapter;
  subchapter: SubChapter;
  topic: Topic;
}

const translations = {
  en: {
    headerTitle: 'Ai based learning',
    headerSubtitle: 'Select a topic from the curriculum to get a step-by-step explanation.',
    errorTitle: 'An Error Occurred',
    initialResultTitle: 'Select a Topic to Begin',
    initialResultSubtitle: 'Your learning material will appear here.',
    aiResponseTitle: 'AI Response',
    explanationForTitle: 'Explanation for',
    curriculumTitle: 'Curriculum',
    footerText: 'Powered by Google Gemini',
    languageSwitch: 'বাংলা',
    previousTopic: 'Previous',
    nextTopic: 'Next',
  },
  bn: {
    headerTitle: 'এআই ভিত্তিক শিক্ষা',
    headerSubtitle: 'ধাপে ধাপে ব্যাখ্যা পেতে পাঠ্যক্রম থেকে একটি বিষয় নির্বাচন করুন।',
    errorTitle: 'একটি ত্রুটি ঘটেছে',
    initialResultTitle: 'শুরু করতে একটি বিষয় নির্বাচন করুন',
    initialResultSubtitle: 'আপনার শেখার উপাদান এখানে প্রদর্শিত হবে।',
    aiResponseTitle: 'AI এর প্রতিক্রিয়া',
    explanationForTitle: 'এর জন্য ব্যাখ্যা',
    curriculumTitle: 'পাঠ্যক্রম',
    footerText: 'Google Gemini দ্বারা চালিত',
    languageSwitch: 'English',
    previousTopic: 'পূর্ববর্তী',
    nextTopic: 'পরবর্তী',
  },
};

const COMPLETED_TOPICS_STORAGE_KEY = 'aiLearningPathfinderProgress';

const App: React.FC = () => {
  const [language, setLanguage] = useState<'en' | 'bn'>('en');
  const [currentResult, setCurrentResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<ActiveTopic | null>(null);
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
        const storedProgress = localStorage.getItem(COMPLETED_TOPICS_STORAGE_KEY);
        if (storedProgress) {
            setCompletedTopics(new Set(JSON.parse(storedProgress)));
        }
    } catch (error) {
        console.error("Failed to load progress from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
        localStorage.setItem(COMPLETED_TOPICS_STORAGE_KEY, JSON.stringify(Array.from(completedTopics)));
    } catch (error) {
        console.error("Failed to save progress to localStorage", error);
    }
  }, [completedTopics]);

  const t = translations[language];

  const toggleLanguage = useCallback(() => {
    setLanguage(prevLang => (prevLang === 'en' ? 'bn' : 'en'));
  }, []);

  const handleTopicSelect = useCallback(async (selection: ActiveTopic) => {
    setActiveTopic(selection);
    setIsLoading(true);
    setCurrentResult(null);
    setError(null);

    const { subject, chapter, subchapter, topic } = selection;
    const prompt = `Think like a trainer and Help me learn about the topic "${topic.name}" from the subchapter "${subchapter.name}" in the chapter "${chapter.name}" of "${subject.name}". step by step in details and use examples with explanations where necessary as I'm a beginner`;

    try {
      const aiResponse = await searchWithAI(prompt, language);
      if (aiResponse.startsWith("An error occurred")) {
          setError(aiResponse);
      } else {
          setCurrentResult(aiResponse);
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
      setError(`Failed to get response from AI: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [language]);

  const handleToggleTopicComplete = useCallback((topicId: string) => {
    setCompletedTopics(prev => {
        const newSet = new Set(prev);
        if (newSet.has(topicId)) {
            newSet.delete(topicId);
        } else {
            newSet.add(topicId);
        }
        return newSet;
    });
  }, []);

  const handlePreviousTopic = useCallback(() => {
    if (!activeTopic) return;
    const { subject, chapter, subchapter, topic } = activeTopic;
    const topicIndex = subchapter.topics.findIndex(t => t.name === topic.name);

    if (topicIndex > 0) {
        const prevTopic = subchapter.topics[topicIndex - 1];
        handleTopicSelect({ subject, chapter, subchapter, topic: prevTopic });
    }
  }, [activeTopic, handleTopicSelect]);

  const handleNextTopic = useCallback(() => {
    if (!activeTopic) return;
    const { subject, chapter, subchapter, topic } = activeTopic;
    const topicIndex = subchapter.topics.findIndex(t => t.name === topic.name);

    if (topicIndex < subchapter.topics.length - 1) {
        const nextTopic = subchapter.topics[topicIndex + 1];
        handleTopicSelect({ subject, chapter, subchapter, topic: nextTopic });
    }
  }, [activeTopic, handleTopicSelect]);

  let isFirstTopic = true;
  let isLastTopic = true;

  if (activeTopic) {
    const { subchapter, topic } = activeTopic;
    const topicIndex = subchapter.topics.findIndex(t => t.name === topic.name);
    if(topicIndex !== -1) {
      isFirstTopic = topicIndex === 0;
      isLastTopic = topicIndex === subchapter.topics.length - 1;
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans flex flex-col">
       <Header 
            title={t.headerTitle}
            subtitle={t.headerSubtitle}
            onLanguageToggle={toggleLanguage}
            languageSwitchText={t.languageSwitch}
        />
      <main className="container mx-auto p-4 flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <aside className="md:col-span-1 lg:col-span-1">
                <CurriculumBrowser 
                    curriculum={curriculum}
                    onTopicSelect={handleTopicSelect}
                    activeTopic={activeTopic}
                    title={t.curriculumTitle}
                    completedTopics={completedTopics}
                    onToggleComplete={handleToggleTopicComplete}
                    language={language}
                    translations={curriculumTranslations}
                />
            </aside>
            <section className="md:col-span-2 lg:col-span-3">
                 <ResultDisplay 
                    result={currentResult} 
                    isLoading={isLoading} 
                    error={error} 
                    query={activeTopic?.topic.name}
                    language={language}
                    onPrevious={handlePreviousTopic}
                    onNext={handleNextTopic}
                    isFirst={isFirstTopic}
                    isLast={isLastTopic}
                    translations={{
                        errorTitle: t.errorTitle,
                        initialTitle: t.initialResultTitle,
                        initialSubtitle: t.initialResultSubtitle,
                        aiResponseTitle: t.aiResponseTitle,
                        explanationForTitle: t.explanationForTitle,
                        previousTopic: t.previousTopic,
                        nextTopic: t.nextTopic,
                    }}
                />
            </section>
        </div>
      </main>
      <footer className="container mx-auto px-4 py-4 text-slate-500 text-sm">
        <div className="flex justify-between items-center">
            <span>{t.footerText}</span>
            <span>Mahmudur Rahman</span>
        </div>
      </footer>
    </div>
  );
};

export default App;