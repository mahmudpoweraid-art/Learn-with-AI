import React from 'react';
import SparklesIcon from './icons/SparklesIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse space-y-4">
        <div className="h-4 bg-slate-700 rounded w-1/4"></div>
        <div className="space-y-2">
            <div className="h-4 bg-slate-700 rounded"></div>
            <div className="h-4 bg-slate-700 rounded w-5/6"></div>
            <div className="h-4 bg-slate-700 rounded w-3/4"></div>
        </div>
        <div className="h-4 bg-slate-700 rounded w-1/2 pt-4"></div>
         <div className="space-y-2">
            <div className="h-4 bg-slate-700 rounded"></div>
            <div className="h-4 bg-slate-700 rounded w-5/6"></div>
        </div>
    </div>
);

interface ResultDisplayProps {
    result: string | null;
    isLoading: boolean;
    error: string | null;
    query?: string | null;
    language: 'en' | 'bn';
    onPrevious: () => void;
    onNext: () => void;
    isFirst: boolean;
    isLast: boolean;
    translations: {
        errorTitle: string;
        initialTitle: string;
        initialSubtitle: string;
        aiResponseTitle: string;
        explanationForTitle: string;
        previousTopic: string;
        nextTopic: string;
    };
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ 
    result, 
    isLoading, 
    error, 
    query, 
    language, 
    onPrevious,
    onNext,
    isFirst,
    isLast,
    translations 
}) => {
    
    const renderInnerContent = () => {
        if (isLoading) {
            return <LoadingSkeleton />;
        }
        
        if (error) {
            return (
                <div className="text-red-400">
                    <p>{error}</p>
                </div>
            );
        }

        if (result) {
            // Simple markdown-like formatter for bold text
            const formatText = (text: string) => {
                return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={index}>{part.slice(2, -2)}</strong>;
                    }
                    return part;
                });
            };

            return (
                <div className="text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
                    {formatText(result)}
                </div>
            );
        }

        return (
            <div className="text-center text-slate-500 py-10 h-full flex flex-col justify-center items-center">
                <SparklesIcon className="w-12 h-12 mx-auto mb-4 text-slate-600"/>
                <h3 className="text-lg font-semibold text-slate-400">{translations.initialTitle}</h3>
                <p>{translations.initialSubtitle}</p>
            </div>
        );
    };

    let title: string | null = null;
    const showHeader = isLoading || !!query;

    if (error) {
        title = translations.errorTitle;
    } else if (query) {
        if (language === 'bn') {
            title = `"${query}" ${translations.explanationForTitle}`;
        } else {
            title = `${translations.explanationForTitle} "${query}"`;
        }
    }

    const navButtonClasses = "flex items-center space-x-2 px-3 py-1.5 text-sm font-medium text-slate-300 bg-slate-700/50 border border-slate-600 rounded-md hover:bg-slate-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed";

    return (
        <div className="w-full h-full">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-6 sm:p-8 min-h-[calc(100vh-200px)] transition-all duration-300">
                {showHeader && title && (
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 border-b border-slate-700 pb-4">
                        <h2 className="flex items-center text-xl font-bold text-slate-100 mb-3 sm:mb-0">
                            <SparklesIcon className="w-6 h-6 mr-2 text-cyan-400 shrink-0" />
                            <span className="truncate">{title}</span>
                        </h2>
                        <div className="flex space-x-2 shrink-0">
                            <button onClick={onPrevious} disabled={isFirst} className={navButtonClasses}>
                                <ChevronLeftIcon className="w-4 h-4" />
                                <span>{translations.previousTopic}</span>
                            </button>
                             <button onClick={onNext} disabled={isLast} className={navButtonClasses}>
                                <span>{translations.nextTopic}</span>
                                <ChevronRightIcon className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
                {renderInnerContent()}
            </div>
        </div>
    );
};

export default ResultDisplay;