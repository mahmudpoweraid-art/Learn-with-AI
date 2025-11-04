import React, { useState } from 'react';
import { Subject, Chapter, SubChapter, Topic } from '../data/curriculum';
import ChevronDownIcon from './icons/ChevronDownIcon';
import CheckboxCheckedIcon from './icons/CheckboxCheckedIcon';
import CheckboxUncheckedIcon from './icons/CheckboxUncheckedIcon';

interface CurriculumBrowserProps {
    curriculum: Subject[];
    onTopicSelect: (selection: { subject: Subject, chapter: Chapter, subchapter: SubChapter, topic: Topic }) => void;
    activeTopic: { subject: Subject, chapter: Chapter, subchapter: SubChapter, topic: Topic } | null;
    title: string;
    completedTopics: Set<string>;
    onToggleComplete: (topicId: string) => void;
    language: 'en' | 'bn';
    translations: any;
}

const CurriculumBrowser: React.FC<CurriculumBrowserProps> = ({ 
    curriculum, 
    onTopicSelect, 
    activeTopic, 
    title, 
    completedTopics, 
    onToggleComplete,
    language,
    translations
}) => {
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

    const toggleSection = (id: string) => {
        setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const generateTopicId = (subject: Subject, chapter: Chapter, subchapter: SubChapter, topic: Topic) => {
        return `${subject.name}|${chapter.name}|${subchapter.name}|${topic.name}`;
    };

    const t = (text: string) => {
        if (language === 'bn' && translations.bn[text]) {
            return translations.bn[text];
        }
        return text;
    };

    return (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 h-full">
            <h2 className="text-xl font-bold text-slate-100 mb-4">{title}</h2>
            <nav>
                <ul>
                    {curriculum.map((subject, sIndex) => {
                        const subjectId = `subject-${sIndex}`;
                        const isSubjectOpen = openSections[subjectId];

                        let completedInSubject = 0;
                        let totalInSubject = 0;
                        subject.chapters.forEach(chapter => {
                            chapter.subchapters.forEach(subchapter => {
                                totalInSubject += subchapter.topics.length;
                                completedInSubject += subchapter.topics.filter(topic => completedTopics.has(generateTopicId(subject, chapter, subchapter, topic))).length;
                            });
                        });

                        return (
                            <li key={subjectId} className="mb-2">
                                <button onClick={() => toggleSection(subjectId)} className="w-full flex justify-between items-center text-left text-lg font-semibold text-cyan-400 p-2 rounded hover:bg-slate-700/50 transition-colors">
                                    <span className="flex-grow">{t(subject.name)}</span>
                                    <span className="text-sm font-normal text-slate-400 shrink-0 mr-2">({completedInSubject}/{totalInSubject})</span>
                                    <ChevronDownIcon className={`w-5 h-5 transition-transform ${isSubjectOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {isSubjectOpen && (
                                    <ul className="pl-4 mt-2 border-l-2 border-slate-700">
                                        {subject.chapters.map((chapter, cIndex) => {
                                            const chapterId = `${subjectId}-chapter-${cIndex}`;
                                            const isChapterOpen = openSections[chapterId];

                                            let completedInChapter = 0;
                                            let totalInChapter = 0;
                                            chapter.subchapters.forEach(subchapter => {
                                                totalInChapter += subchapter.topics.length;
                                                completedInChapter += subchapter.topics.filter(topic => completedTopics.has(generateTopicId(subject, chapter, subchapter, topic))).length;
                                            });

                                            return (
                                                <li key={chapterId} className="mb-1">
                                                     <button onClick={() => toggleSection(chapterId)} className="w-full flex justify-between items-center text-left font-medium text-slate-200 p-2 rounded hover:bg-slate-700/50 transition-colors">
                                                        <span className="flex-grow text-left">{t(chapter.name)}</span>
                                                        <span className="text-xs font-normal text-slate-500 shrink-0 mr-2">({completedInChapter}/{totalInChapter})</span>
                                                        <ChevronDownIcon className={`w-4 h-4 transition-transform ${isChapterOpen ? 'rotate-180' : ''}`} />
                                                    </button>
                                                    {isChapterOpen && (
                                                        <ul className="pl-4 mt-1 border-l border-slate-600">
                                                            {chapter.subchapters.map((subchapter, scIndex) => {
                                                                const completedInSubchapter = subchapter.topics.filter(topic => completedTopics.has(generateTopicId(subject, chapter, subchapter, topic))).length;
                                                                const totalInSubchapter = subchapter.topics.length;
                                                                return(
                                                                <li key={`${chapterId}-subchapter-${scIndex}`} className="py-1">
                                                                    <h4 className="font-semibold text-slate-400 px-2 py-1 flex justify-between items-center">
                                                                        <span>{t(subchapter.name)}</span>
                                                                        <span className="text-xs font-normal text-slate-500">({completedInSubchapter}/{totalInSubchapter})</span>
                                                                    </h4>
                                                                    <ul>
                                                                        {subchapter.topics.map((topic, tIndex) => {
                                                                            const topicId = generateTopicId(subject, chapter, subchapter, topic);
                                                                            const isActive = activeTopic?.topic.name === topic.name && activeTopic?.subchapter.name === subchapter.name;
                                                                            const isCompleted = completedTopics.has(topicId);
                                                                            return (
                                                                                <li key={`${chapterId}-topic-${tIndex}`}>
                                                                                    <div className="flex items-center justify-start group">
                                                                                        <button 
                                                                                            onClick={() => onToggleComplete(topicId)}
                                                                                            className="shrink-0 p-2 text-left"
                                                                                            aria-label={`Mark topic as ${isCompleted ? 'incomplete' : 'complete'}`}
                                                                                        >
                                                                                        {isCompleted ? (
                                                                                            <CheckboxCheckedIcon className="w-5 h-5 text-cyan-400" />
                                                                                        ) : (
                                                                                            <CheckboxUncheckedIcon className="w-5 h-5 text-slate-500 group-hover:text-slate-300 transition-colors" />
                                                                                        )}
                                                                                        </button>
                                                                                        <button 
                                                                                            onClick={() => onTopicSelect({ subject, chapter, subchapter, topic })}
                                                                                            className={`w-full text-left px-1 py-2 rounded transition-colors text-sm ${isActive ? 'bg-cyan-600/30 text-cyan-300 font-medium' : 'text-slate-300 hover:bg-slate-700/50'}`}
                                                                                        >
                                                                                            {t(topic.name)}
                                                                                        </button>
                                                                                    </div>
                                                                                </li>
                                                                            )
                                                                        })}
                                                                    </ul>
                                                                </li>
                                                            )})}
                                                        </ul>
                                                    )}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </div>
    );
};

export default CurriculumBrowser;