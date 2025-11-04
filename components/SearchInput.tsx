
import React, { useState } from 'react';

const LoaderIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" {...props}>
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

interface SearchInputProps {
    onSearch: (query: string) => void;
    isLoading: boolean;
    placeholder: string;
    buttonText: string;
    loadingText: string;
}

const SearchInput: React.FC<SearchInputProps> = ({ onSearch, isLoading, placeholder, buttonText, loadingText }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto px-4 mt-4">
            <div className="relative">
                <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    className="w-full h-28 p-4 text-slate-200 bg-slate-800 border-2 border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-200 resize-none"
                    disabled={isLoading}
                    rows={3}
                />
            </div>
            <div className="flex justify-end mt-4">
                <button
                    type="submit"
                    disabled={isLoading || !query.trim()}
                    className="flex items-center justify-center w-full sm:w-auto px-6 py-3 font-semibold text-white bg-cyan-600 rounded-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200"
                >
                    {isLoading ? (
                        <>
                            <LoaderIcon />
                            <span>{loadingText}</span>
                        </>
                    ) : (
                        buttonText
                    )}
                </button>
            </div>
        </form>
    );
};

export default SearchInput;
