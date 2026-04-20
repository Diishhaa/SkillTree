import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Lock, Unlock, Play, ChevronLeft } from 'lucide-react';

const API_BASE = 'http://localhost:8000/api';

function App() {
  const [view, setView] = useState('tree'); // 'tree' or 'quiz'
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [tree, setTree] = useState([]);
  const [user, setUser] = useState({ username: '...', xp: 0, level: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const userRes = await axios.get(`${API_BASE}/user/1`);
      const treeRes = await axios.get(`${API_BASE}/tree/1`);
      setUser(userRes.data);
      setTree(treeRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStartQuiz = (topic) => {
    if (!topic.unlocked) return;
    setSelectedTopic(topic);
    setView('quiz');
  };

  if (loading) return <div className="pixel-font" style={{padding: '2rem'}}>Loading Quest...</div>;

  return (
    <div>
      <header className="profile-bar">
        <div className="pixel-font">PLAYER: {user.username}</div>
        <div className="pixel-font">LEVEL: {user.level} | XP: {user.xp}</div>
      </header>

      <main className="game-container">
        {view === 'tree' ? (
          <div>
            <h2 className="pixel-font">SKILL TREE</h2>
            <div className="skill-tree">
              {tree.map(node => (
                <div 
                  key={node.id} 
                  className={`node ${node.is_mastered ? 'mastered' : node.unlocked ? 'unlocked' : 'locked'}`}
                  onClick={() => handleStartQuiz(node)}
                >
                  {node.is_mastered ? <Trophy color="#2ecc71" /> : node.unlocked ? <Unlock /> : <Lock />}
                  <span className="node-label pixel-font">{node.name}</span>
                  <div className="mastery-bar">
                    <div 
                      className="mastery-fill" 
                      style={{ width: `${node.mastery * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <QuizView 
            topic={selectedTopic} 
            user={user} 
            onBack={() => { setView('tree'); fetchData(); }} 
          />
        )}
      </main>
    </div>
  );
}

function QuizView({ topic, user, onBack }) {
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [viz, setViz] = useState(null);

  useEffect(() => {
    axios.get(`${API_BASE}/questions/${topic.id}`).then(res => setQuestions(res.data));
    axios.get(`${API_BASE}/viz/mastery/1/${topic.id}`).then(res => setViz(res.data.image));
  }, [topic.id]);

  const handleAnswer = async (answer) => {
    const correct = answer === questions[currentIdx].correct_answer;
    setFeedback(correct ? 'CORRECT! +10 XP' : 'WRONG! TRY AGAIN');
    
    await axios.post(`${API_BASE}/quiz/submit`, {
      user_id: 1,
      topic_id: topic.id,
      correct: correct
    });

    setTimeout(() => {
      setFeedback(null);
      if (currentIdx < questions.length - 1) {
        setCurrentIdx(currentIdx + 1);
      } else {
        onBack();
      }
    }, 1500);
  };

  if (!questions.length) return <div className="pixel-font">No questions for this topic yet!</div>;

  const q = questions[currentIdx];
  const options = JSON.parse(q.options);

  return (
    <div className="pixel-card">
      <button onClick={onBack} className="pixel-button" style={{marginBottom: '1rem'}}>
        <ChevronLeft size={16} /> BACK
      </button>
      <h3 className="pixel-font">{topic.name} MISSION</h3>
      
      {viz && (
        <div style={{textAlign: 'center', margin: '1rem 0'}}>
          <img 
            src={`data:image/png;base64,${viz}`} 
            alt="Mastery Trend" 
            style={{maxWidth: '100%', border: '2px solid #000'}} 
          />
        </div>
      )}

      <p style={{fontSize: '1.2rem', margin: '1.5rem 0'}}>{q.text}</p>
      
      <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
        {options.map(opt => (
          <button 
            key={opt} 
            className="pixel-button" 
            onClick={() => handleAnswer(opt)}
            disabled={feedback !== null}
          >
            {opt}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="pixel-font" style={{
          marginTop: '2rem', 
          color: feedback.includes('CORRECT') ? '#2ecc71' : '#e74c3c',
          textAlign: 'center'
        }}>
          {feedback}
        </div>
      )}
    </div>
  );
}

export default App;
