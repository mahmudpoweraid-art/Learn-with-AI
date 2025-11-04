
import React from 'react';

interface HistoryItem {
  query: string;
  result: string;
}

interface HistoryListProps {
  history: HistoryItem[];
  onSelect: (index: number) => void;
  selectedIndex: number | null;
  title: string;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect, selectedIndex, title }) => {
  if (history.length === 0) {
    return null; // Don't render anything if there's no history
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-8 mb-8">
      <h2 className="text-2xl font-bold text-slate-100 mb-4">
        {title}
      </h2>
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg">
        <ul className="divide-y divide-slate-700">
          {history.map((item, index) => {
            const isSelected = selectedIndex === index;
            return (
              <li key={index}>
                <button
                  onClick={() => onSelect(index)}
                  className={`w-full text-left p-4 transition-colors duration-200 ${
                    isSelected
                      ? 'bg-cyan-600/20'
                      : 'hover:bg-slate-700/50'
                  }`}
                  aria-pressed={isSelected}
                >
                  <span className={`font-semibold mr-3 ${isSelected ? 'text-cyan-300' : 'text-slate-400'}`}>
                    {index + 1}.
                  </span>
                  <span className={` ${isSelected ? 'text-cyan-300 font-medium' : 'text-slate-200'}`}>
                    {item.query}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default HistoryList;
