import React, { useState, useEffect } from 'react';
import { Mail, Send, Clock, Heart, Sparkles, BookOpen, Calendar } from 'lucide-react';

// Types
interface Letter {
  id: string;
  content: string;
  type: 'casual' | 'thoughtful' | 'deep' | 'nostalgic';
  sentAt: Date;
  deliveryAt: Date;
  from: string;
  to: string;
  status: 'writing' | 'sent' | 'delivered' | 'read';
}

interface User {
  id: string;
  name: string;
  avatar: string;
  location: string;
  interests: string[];
}

// Mock data
const mockUser: User = {
  id: '1',
  name: 'Alex',
  avatar: '👋',
  location: 'San Francisco, CA',
  interests: ['books', 'travel', 'coffee', 'photography']
};

const mockPenPal: User = {
  id: '2',
  name: 'Morgan',
  avatar: '✨',
  location: 'Portland, OR',
  interests: ['hiking', 'music', 'cooking', 'art']
};

const mockLetters: Letter[] = [
  {
    id: '1',
    content: 'Hey there! I hope this letter finds you well. I wanted to tell you about this amazing book I just finished reading...',
    type: 'thoughtful',
    sentAt: new Date('2024-09-15'),
    deliveryAt: new Date('2024-09-18'),
    from: mockPenPal.name,
    to: mockUser.name,
    status: 'delivered'
  },
  {
    id: '2',
    content: 'The weather here has been absolutely gorgeous lately. It makes me want to go on a spontaneous adventure...',
    type: 'casual',
    sentAt: new Date('2024-09-10'),
    deliveryAt: new Date('2024-09-11'),
    from: mockPenPal.name,
    to: mockUser.name,
    status: 'read'
  }
];

// Components
const LetterTypeSelector = ({ selectedType, onTypeChange, estimatedDelay }: {
  selectedType: Letter['type'];
  onTypeChange: (type: Letter['type']) => void;
  estimatedDelay: string;
}) => {
  const types = [
    { 
      value: 'casual' as const, 
      label: 'Casual', 
      icon: '💫', 
      delay: '~1 day',
      description: 'Quick thoughts and daily updates'
    },
    { 
      value: 'thoughtful' as const, 
      label: 'Thoughtful', 
      icon: '🌙', 
      delay: '~3 days',
      description: 'Meaningful conversations and reflections'
    },
    { 
      value: 'deep' as const, 
      label: 'Deep', 
      icon: '🌊', 
      delay: '~1 week',
      description: 'Life stories and profound sharing'
    },
    { 
      value: 'nostalgic' as const, 
      label: 'Nostalgic', 
      icon: '📮', 
      delay: '~1 month',
      description: 'Memories and timeless thoughts'
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      {types.map((type) => (
        <button
          key={type.value}
          onClick={() => onTypeChange(type.value)}
          className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
            selectedType === type.value
              ? 'border-blue-500 bg-blue-50 shadow-md'
              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">{type.icon}</span>
            <span className="font-semibold text-gray-900">{type.label}</span>
          </div>
          <div className="text-sm text-gray-600 mb-1">{type.description}</div>
          <div className="text-xs text-blue-600 font-medium">{type.delay}</div>
        </button>
      ))}
    </div>
  );
};

const LetterWriter = ({ penPal, onSend }: { penPal: User; onSend: (letter: Omit<Letter, 'id' | 'sentAt' | 'deliveryAt'>) => void }) => {
  const [content, setContent] = useState('');
  const [letterType, setLetterType] = useState<Letter['type']>('casual');
  const [estimatedDelay, setEstimatedDelay] = useState('~1 day');

  const handleSend = () => {
    if (content.trim()) {
      onSend({
        content: content.trim(),
        type: letterType,
        from: mockUser.name,
        to: penPal.name,
        status: 'sent'
      });
      setContent('');
    }
  };

  const getDelayForType = (type: Letter['type']) => {
    const delays = {
      casual: '~1 day',
      thoughtful: '~3 days', 
      deep: '~1 week',
      nostalgic: '~1 month'
    };
    return delays[type];
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl">
          ✍️
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Write to {penPal.name}</h2>
          <p className="text-gray-600">{penPal.location}</p>
        </div>
      </div>

      <LetterTypeSelector 
        selectedType={letterType}
        onTypeChange={(type) => {
          setLetterType(type);
          setEstimatedDelay(getDelayForType(type));
        }}
        estimatedDelay={estimatedDelay}
      />

      <div className="mb-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={`Dear ${penPal.name},\n\nI hope this letter finds you well...`}
          className="w-full h-40 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          style={{ fontFamily: 'Georgia, serif' }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>Will arrive in {estimatedDelay}</span>
        </div>
        <button
          onClick={handleSend}
          disabled={!content.trim()}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send className="w-4 h-4" />
          Send Letter
        </button>
      </div>
    </div>
  );
};

const LetterCard = ({ letter }: { letter: Letter }) => {
  const getTypeIcon = (type: Letter['type']) => {
    const icons = {
      casual: '💫',
      thoughtful: '🌙',
      deep: '🌊',
      nostalgic: '📮'
    };
    return icons[type];
  };

  const getStatusColor = (status: Letter['status']) => {
    const colors = {
      writing: 'bg-gray-100 text-gray-600',
      sent: 'bg-yellow-100 text-yellow-700',
      delivered: 'bg-green-100 text-green-700',
      read: 'bg-blue-100 text-blue-700'
    };
    return colors[status];
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getTypeIcon(letter.type)}</span>
          <div>
            <h3 className="font-semibold text-gray-900">From {letter.from}</h3>
            <p className="text-sm text-gray-600 capitalize">{letter.type} letter</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(letter.status)}`}>
          {letter.status}
        </span>
      </div>
      
      <p className="text-gray-700 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
        {letter.content}
      </p>
      
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>Sent {letter.sentAt.toLocaleDateString()}</span>
        {letter.status === 'delivered' && (
          <span>Delivered {letter.deliveryAt.toLocaleDateString()}</span>
        )}
      </div>
    </div>
  );
};

const Dashboard = ({ letters, penPal }: { letters: Letter[]; penPal: User }) => {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl">
            {penPal.avatar}
          </div>
          <div>
            <h2 className="text-2xl font-bold">Your Pen Pal: {penPal.name}</h2>
            <p className="text-purple-100">{penPal.location}</p>
            <div className="flex gap-2 mt-2">
              {penPal.interests.map((interest) => (
                <span key={interest} className="px-2 py-1 bg-white/20 rounded-full text-xs">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <Mail className="w-5 h-5 text-blue-600" />
            <span className="font-semibold">Letters Received</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{letters.length}</div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <Send className="w-5 h-5 text-green-600" />
            <span className="font-semibold">Letters Sent</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">3</div>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-5 h-5 text-purple-600" />
            <span className="font-semibold">In Transit</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">1</div>
        </div>
      </div>
    </div>
  );
};

// Main App
export default function PenPalApp() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'inbox' | 'write'>('dashboard');
  const [letters, setLetters] = useState<Letter[]>(mockLetters);

  const handleSendLetter = (newLetter: Omit<Letter, 'id' | 'sentAt' | 'deliveryAt'>) => {
    const letter: Letter = {
      ...newLetter,
      id: Date.now().toString(),
      sentAt: new Date(),
      deliveryAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // 1 day from now
    };
    setLetters(prev => [letter, ...prev]);
    setCurrentView('inbox');
  };

  const Navigation = () => (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xl">
            📮
          </div>
          <h1 className="text-xl font-bold text-gray-900">Digital Pen Pal</h1>
        </div>
        
        <div className="flex gap-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Calendar },
            { id: 'inbox', label: 'Inbox', icon: Mail },
            { id: 'write', label: 'Write', icon: BookOpen }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setCurrentView(id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                currentView === id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-6 py-8">
        {currentView === 'dashboard' && (
          <Dashboard letters={letters} penPal={mockPenPal} />
        )}
        
        {currentView === 'inbox' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Letters</h2>
            {letters.length > 0 ? (
              <div className="space-y-4">
                {letters.map((letter) => (
                  <LetterCard key={letter.id} letter={letter} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No letters yet. Why not write one?</p>
              </div>
            )}
          </div>
        )}
        
        {currentView === 'write' && (
          <LetterWriter penPal={mockPenPal} onSend={handleSendLetter} />
        )}
      </main>
    </div>
  );
}