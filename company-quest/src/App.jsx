import React, { useState, useEffect } from 'react';
import {
  Sparkles, Crown, Users, Briefcase, Trophy, Scroll, Plus, X, Heart,
  Coins, Star, Zap, Target, Coffee, Rocket, MessageCircle, Check
} from 'lucide-react';

const STORAGE_KEY = 'company_quest_data';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [step, setStep] = useState('welcome');
  const [activeTab, setActiveTab] = useState('home');
  const [assistantMsg, setAssistantMsg] = useState('');
  const [showAssistant, setShowAssistant] = useState(false);

  const [company, setCompany] = useState({
    name: '',
    slogan: '',
    mission: '',
    level: 1,
    xp: 0,
    coins: 5000,
    reputation: 10,
  });

  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);

  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [showAddProject, setShowAddProject] = useState(false);

  // 載入資料
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        setCompany(data.company);
        setEmployees(data.employees || []);
        setProjects(data.projects || []);
        if (data.company.name) setStep('dashboard');
      }
    } catch (e) {}
    setLoaded(true);
  }, []);

  // 儲存資料
  const saveData = (newData) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          company: newData.company || company,
          employees: newData.employees || employees,
          projects: newData.projects || projects,
        })
      );
    } catch (e) {}
  };

  const showAssistantMessage = (msg) => {
    setAssistantMsg(msg);
    setShowAssistant(true);
    setTimeout(() => setShowAssistant(false), 6000);
  };

  const finishNaming = () => {
    if (!company.name.trim()) return;
    const newCompany = { ...company, xp: 50, reputation: 15 };
    setCompany(newCompany);
    setStep('dashboard');
    saveData({ company: newCompany });
    setTimeout(
      () => showAssistantMessage(`太棒了！「${company.name}」誕生了！🎉 我是你的助手小昱，先去看看「公司寶典」填寫公司理念吧～`),
      500
    );
  };

  const addEmployee = (data) => {
    const newEmp = {
      id: Date.now(),
      ...data,
      level: 1,
      mood: 80,
      avatar: ['🦊', '🐱', '🐶', '🐰', '🦉', '🐼', '🦁', '🐯'][Math.floor(Math.random() * 8)],
    };
    const newEmployees = [...employees, newEmp];
    const newCompany = { ...company, xp: company.xp + 30, reputation: company.reputation + 5 };
    setEmployees(newEmployees);
    setCompany(newCompany);
    setShowAddEmployee(false);
    saveData({ employees: newEmployees, company: newCompany });
    showAssistantMessage(`歡迎 ${data.name} 加入隊伍！+30 XP 🌟`);
  };

  const addProject = (data) => {
    const newProj = {
      id: Date.now(),
      ...data,
      status: 'in_progress',
      progress: 0,
      createdAt: new Date().toLocaleDateString('zh-TW'),
    };
    const newProjects = [...projects, newProj];
    setProjects(newProjects);
    setShowAddProject(false);
    saveData({ projects: newProjects });
    showAssistantMessage(`新任務「${data.name}」開始！加油 💪`);
  };

  const completeProject = (id) => {
    const proj = projects.find((p) => p.id === id);
    const newProjects = projects.map((p) => (p.id === id ? { ...p, status: 'done', progress: 100 } : p));
    const reward = parseInt(proj.budget) || 0;
    const newCompany = {
      ...company,
      coins: company.coins + reward,
      xp: company.xp + 100,
      reputation: company.reputation + 10,
    };
    setProjects(newProjects);
    setCompany(newCompany);
    saveData({ projects: newProjects, company: newCompany });
    showAssistantMessage(`案子完成！💰 +$${reward} ｜ ⭐ +100 XP ｜ ❤️ +10 聲望`);
  };

  const deleteProject = (id) => {
    const newProjects = projects.filter((p) => p.id !== id);
    setProjects(newProjects);
    saveData({ projects: newProjects });
  };

  const deleteEmployee = (id) => {
    const newEmployees = employees.filter((e) => e.id !== id);
    setEmployees(newEmployees);
    saveData({ employees: newEmployees });
  };

  const updateCompanyField = (field, value) => {
    const newCompany = { ...company, [field]: value };
    setCompany(newCompany);
    saveData({ company: newCompany });
  };

  const resetGame = () => {
    if (!confirm('確定要重新開始？所有資料會被清除')) return;
    localStorage.removeItem(STORAGE_KEY);
    setCompany({ name: '', slogan: '', mission: '', level: 1, xp: 0, coins: 5000, reputation: 10 });
    setEmployees([]);
    setProjects([]);
    setStep('welcome');
  };

  const levelXp = company.level * 200;
  const xpProgress = (company.xp / levelXp) * 100;
  useEffect(() => {
    if (company.xp >= levelXp && step === 'dashboard') {
      const newCompany = { ...company, level: company.level + 1, xp: company.xp - levelXp };
      setCompany(newCompany);
      saveData({ company: newCompany });
      showAssistantMessage(`🎊 升級！現在 LV.${newCompany.level} 了！`);
    }
  }, [company.xp]);

  if (!loaded) return null;

  if (step === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center p-6">
        <div className="max-w-md text-center">
          <div className="text-7xl mb-4 animate-bounce">🏢✨</div>
          <h1 className="text-4xl font-black text-stone-800 mb-3">公司大冒險</h1>
          <p className="text-stone-600 mb-8 leading-relaxed">把開公司當成一場 RPG 遊戲<br/>每個決定都是任務、每位夥伴都是隊友</p>
          <div className="bg-white/80 backdrop-blur rounded-3xl p-6 mb-6 shadow-xl border-4 border-orange-200">
            <div className="text-4xl mb-2">🦊</div>
            <p className="text-stone-700 font-medium leading-relaxed">
              嗨！我是你的助手 <span className="font-bold text-orange-600">小昱</span><br/>
              準備好打造你的事業帝國了嗎？
            </p>
          </div>
          <button
            onClick={() => setStep('naming')}
            className="bg-gradient-to-r from-orange-400 to-rose-400 text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg hover:scale-105 transition-transform"
          >
            開始冒險 →
          </button>
        </div>
      </div>
    );
  }

  if (step === 'naming') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="bg-white/90 backdrop-blur rounded-3xl p-8 shadow-xl border-4 border-orange-200">
            <div className="flex items-start gap-3 mb-6">
              <div className="text-4xl">🦊</div>
              <div className="bg-orange-100 rounded-2xl rounded-tl-sm p-4 flex-1">
                <p className="text-stone-700 font-medium">先告訴我你的公司名字吧！這會決定大家怎麼稱呼你 👀</p>
              </div>
            </div>
            <input
              type="text"
              value={company.name}
              onChange={(e) => setCompany({ ...company, name: e.target.value })}
              placeholder="例如：閃光行銷工作室"
              className="w-full px-5 py-4 rounded-2xl border-2 border-orange-200 focus:border-orange-400 focus:outline-none text-lg font-medium"
              autoFocus
            />
            <input
              type="text"
              value={company.slogan}
              onChange={(e) => setCompany({ ...company, slogan: e.target.value })}
              placeholder="一句話形容你的公司（選填）"
              className="w-full mt-3 px-5 py-3 rounded-2xl border-2 border-orange-200 focus:border-orange-400 focus:outline-none"
            />
            <button
              onClick={finishNaming}
              disabled={!company.name.trim()}
              className="w-full mt-6 bg-gradient-to-r from-orange-400 to-rose-400 text-white font-bold py-4 rounded-full text-lg shadow-lg hover:scale-105 disabled:opacity-40 disabled:hover:scale-100 transition-transform"
            >
              建立公司 ✨
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="bg-white/70 backdrop-blur-md border-b-2 border-orange-100 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🏢</div>
            <div>
              <div className="font-black text-stone-800 leading-tight">{company.name}</div>
              <div className="text-xs text-stone-500">{company.slogan || '尚未設定標語'}</div>
            </div>
          </div>
          <button onClick={resetGame} className="text-xs text-stone-400 hover:text-rose-400">重置</button>
        </div>

        <div className="max-w-5xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto">
          <StatPill icon={<Crown className="w-4 h-4" />} label="LV" value={company.level} color="from-amber-300 to-orange-400" />
          <StatPill icon={<Zap className="w-4 h-4" />} label="XP" value={`${company.xp}/${levelXp}`} color="from-violet-300 to-purple-400" />
          <StatPill icon={<Coins className="w-4 h-4" />} label="$" value={company.coins.toLocaleString()} color="from-yellow-300 to-amber-400" />
          <StatPill icon={<Heart className="w-4 h-4" />} label="聲望" value={company.reputation} color="from-rose-300 to-pink-400" />
        </div>

        <div className="h-1.5 bg-orange-100">
          <div
            className="h-full bg-gradient-to-r from-orange-400 to-rose-400 transition-all duration-500"
            style={{ width: `${xpProgress}%` }}
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-4 pb-32">
        {activeTab === 'home' && <HomeTab company={company} employees={employees} projects={projects} setActiveTab={setActiveTab} />}
        {activeTab === 'codex' && <CodexTab company={company} updateCompanyField={updateCompanyField} />}
        {activeTab === 'team' && <TeamTab employees={employees} setShowAddEmployee={setShowAddEmployee} deleteEmployee={deleteEmployee} />}
        {activeTab === 'quests' && <QuestsTab projects={projects} setShowAddProject={setShowAddProject} completeProject={completeProject} deleteProject={deleteProject} />}
        {activeTab === 'trophy' && <TrophyTab company={company} employees={employees} projects={projects} />}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t-2 border-orange-100 z-30">
        <div className="max-w-5xl mx-auto flex justify-around py-2 px-2">
          <NavBtn icon="🏠" label="大廳" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
          <NavBtn icon="📜" label="寶典" active={activeTab === 'codex'} onClick={() => setActiveTab('codex')} />
          <NavBtn icon="👥" label="隊員" active={activeTab === 'team'} onClick={() => setActiveTab('team')} />
          <NavBtn icon="🎯" label="任務" active={activeTab === 'quests'} onClick={() => setActiveTab('quests')} />
          <NavBtn icon="🏆" label="成就" active={activeTab === 'trophy'} onClick={() => setActiveTab('trophy')} />
        </div>
      </div>

      {showAssistant && (
        <div className="fixed bottom-24 left-4 right-4 max-w-md mx-auto z-40 animate-slideUp">
          <div className="bg-white rounded-3xl rounded-bl-sm p-4 shadow-2xl border-4 border-orange-200 flex items-start gap-3">
            <div className="text-3xl">🦊</div>
            <p className="text-stone-700 font-medium text-sm leading-relaxed pt-1">{assistantMsg}</p>
            <button onClick={() => setShowAssistant(false)} className="text-stone-400">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {showAddEmployee && <AddEmployeeModal onClose={() => setShowAddEmployee(false)} onAdd={addEmployee} />}
      {showAddProject && <AddProjectModal onClose={() => setShowAddProject(false)} onAdd={addProject} />}

      <style>{`
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slideUp { animation: slideUp 0.3s; }
      `}</style>
    </div>
  );
}

function StatPill({ icon, label, value, color }) {
  return (
    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r ${color} text-white text-xs font-bold whitespace-nowrap shadow-sm`}>
      {icon}
      <span className="opacity-80">{label}</span>
      <span>{value}</span>
    </div>
  );
}

function NavBtn({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-0.5 py-2 px-4 rounded-2xl transition ${active ? 'bg-orange-100' : ''}`}
    >
      <span className={`text-2xl ${active ? 'scale-110' : 'opacity-60'} transition-transform`}>{icon}</span>
      <span className={`text-xs font-bold ${active ? 'text-orange-600' : 'text-stone-400'}`}>{label}</span>
    </button>
  );
}

function HomeTab({ company, employees, projects, setActiveTab }) {
  const inProgress = projects.filter((p) => p.status === 'in_progress').length;
  const done = projects.filter((p) => p.status === 'done').length;

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-orange-300 via-rose-300 to-pink-300 rounded-3xl p-6 text-white shadow-xl">
        <div className="text-sm opacity-90 mb-1">歡迎回來，老闆 👑</div>
        <div className="text-2xl font-black mb-3">今天要打怪嗎？</div>
        <div className="flex items-center gap-3 bg-white/20 rounded-2xl p-3 backdrop-blur">
          <div className="text-3xl">🦊</div>
          <p className="text-sm font-medium">
            {inProgress === 0 ? '還沒有進行中的案子，去「任務」新增一個吧！' : `還有 ${inProgress} 個任務在進行中，加油！`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <SummaryCard icon={<Users className="w-5 h-5" />} label="夥伴" value={employees.length} color="bg-violet-100 text-violet-600" onClick={() => setActiveTab('team')} />
        <SummaryCard icon={<Briefcase className="w-5 h-5" />} label="進行中" value={inProgress} color="bg-emerald-100 text-emerald-600" onClick={() => setActiveTab('quests')} />
        <SummaryCard icon={<Trophy className="w-5 h-5" />} label="已完成" value={done} color="bg-amber-100 text-amber-600" onClick={() => setActiveTab('quests')} />
        <SummaryCard icon={<Scroll className="w-5 h-5" />} label="公司寶典" value={company.mission ? '已設定' : '待填'} color="bg-sky-100 text-sky-600" onClick={() => setActiveTab('codex')} />
      </div>

      <div className="bg-white rounded-3xl p-5 shadow-md border-2 border-orange-100">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-5 h-5 text-orange-500" />
          <h3 className="font-black text-stone-800">今日小目標</h3>
        </div>
        <div className="space-y-2">
          <DailyQuest done={!!company.mission} text="填寫公司理念" reward="+20 XP" />
          <DailyQuest done={employees.length > 0} text="招募第一位夥伴" reward="+30 XP" />
          <DailyQuest done={projects.length > 0} text="開啟第一個案子" reward="+50 XP" />
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value, color, onClick }) {
  return (
    <button onClick={onClick} className="bg-white rounded-2xl p-4 shadow-md border-2 border-orange-50 hover:scale-105 transition-transform text-left">
      <div className={`inline-flex p-2 rounded-xl ${color} mb-2`}>{icon}</div>
      <div className="text-2xl font-black text-stone-800">{value}</div>
      <div className="text-xs text-stone-500">{label}</div>
    </button>
  );
}

function DailyQuest({ done, text, reward }) {
  return (
    <div className={`flex items-center justify-between p-3 rounded-2xl ${done ? 'bg-emerald-50' : 'bg-stone-50'}`}>
      <div className="flex items-center gap-3">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${done ? 'bg-emerald-400' : 'border-2 border-stone-300'}`}>
          {done && <Check className="w-4 h-4 text-white" />}
        </div>
        <span className={`font-medium ${done ? 'text-stone-400 line-through' : 'text-stone-700'}`}>{text}</span>
      </div>
      <span className="text-xs font-bold text-orange-500">{reward}</span>
    </div>
  );
}

function CodexTab({ company, updateCompanyField }) {
  return (
    <div className="space-y-4">
      <div className="text-center py-4">
        <div className="text-5xl mb-2">📜</div>
        <h2 className="text-2xl font-black text-stone-800">公司寶典</h2>
        <p className="text-stone-500 text-sm">記下公司的靈魂</p>
      </div>
      <CodexField label="公司名稱" emoji="🏢" value={company.name} onChange={(v) => updateCompanyField('name', v)} />
      <CodexField label="一句話標語" emoji="✨" value={company.slogan} placeholder="例如：用創意打動每一個品牌" onChange={(v) => updateCompanyField('slogan', v)} />
      <CodexField label="使命 / 章程" emoji="🎯" value={company.mission} placeholder="我們存在的理由是..." onChange={(v) => updateCompanyField('mission', v)} multiline />
    </div>
  );
}

function CodexField({ label, emoji, value, onChange, placeholder, multiline }) {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-md border-2 border-orange-100">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{emoji}</span>
        <span className="font-bold text-stone-700">{label}</span>
      </div>
      {multiline ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={4}
          className="w-full px-4 py-3 rounded-2xl bg-orange-50/50 border-2 border-transparent focus:border-orange-300 focus:outline-none resize-none" />
      ) : (
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
          className="w-full px-4 py-3 rounded-2xl bg-orange-50/50 border-2 border-transparent focus:border-orange-300 focus:outline-none" />
      )}
    </div>
  );
}

function TeamTab({ employees, setShowAddEmployee, deleteEmployee }) {
  return (
    <div className="space-y-4">
      <div className="text-center py-4">
        <div className="text-5xl mb-2">👥</div>
        <h2 className="text-2xl font-black text-stone-800">我的夥伴</h2>
        <p className="text-stone-500 text-sm">{employees.length} 位夥伴正在並肩作戰</p>
      </div>

      {employees.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 text-center border-2 border-dashed border-orange-200">
          <div className="text-5xl mb-3 opacity-50">🪺</div>
          <p className="text-stone-500 mb-4">隊伍還很空，招募第一位夥伴吧！</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {employees.map((emp) => (
            <div key={emp.id} className="bg-white rounded-2xl p-4 shadow-md border-2 border-violet-100 relative">
              <button onClick={() => deleteEmployee(emp.id)}
                className="absolute top-2 right-2 w-6 h-6 rounded-full bg-stone-100 text-stone-400 hover:bg-rose-100 hover:text-rose-500 flex items-center justify-center">
                <X className="w-3 h-3" />
              </button>
              <div className="text-5xl text-center mb-2">{emp.avatar}</div>
              <div className="text-center">
                <div className="font-black text-stone-800">{emp.name}</div>
                <div className="text-xs text-violet-500 font-bold">{emp.role}</div>
                <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-100 text-violet-600 text-xs font-bold">
                  <Star className="w-3 h-3" /> LV.{emp.level}
                </div>
                <div className="mt-2 text-xs text-stone-400">心情 {emp.mood}/100 ❤️</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button onClick={() => setShowAddEmployee(true)}
        className="w-full bg-gradient-to-r from-violet-400 to-purple-400 text-white font-bold py-4 rounded-2xl shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
        <Plus className="w-5 h-5" /> 招募新夥伴
      </button>
    </div>
  );
}

function QuestsTab({ projects, setShowAddProject, completeProject, deleteProject }) {
  const inProgress = projects.filter((p) => p.status === 'in_progress');
  const done = projects.filter((p) => p.status === 'done');

  return (
    <div className="space-y-4">
      <div className="text-center py-4">
        <div className="text-5xl mb-2">🎯</div>
        <h2 className="text-2xl font-black text-stone-800">任務板</h2>
        <p className="text-stone-500 text-sm">每個案子都是一場冒險</p>
      </div>

      <button onClick={() => setShowAddProject(true)}
        className="w-full bg-gradient-to-r from-emerald-400 to-teal-400 text-white font-bold py-4 rounded-2xl shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
        <Plus className="w-5 h-5" /> 接下新案子
      </button>

      {inProgress.length > 0 && (
        <div>
          <div className="font-black text-stone-700 mb-2 px-2 flex items-center gap-2">
            <Rocket className="w-4 h-4 text-emerald-500" /> 進行中（{inProgress.length}）
          </div>
          <div className="space-y-2">
            {inProgress.map((p) => (
              <ProjectCard key={p.id} project={p} onComplete={() => completeProject(p.id)} onDelete={() => deleteProject(p.id)} />
            ))}
          </div>
        </div>
      )}

      {done.length > 0 && (
        <div>
          <div className="font-black text-stone-700 mb-2 px-2 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" /> 已完成（{done.length}）
          </div>
          <div className="space-y-2">
            {done.map((p) => (
              <ProjectCard key={p.id} project={p} onDelete={() => deleteProject(p.id)} done />
            ))}
          </div>
        </div>
      )}

      {projects.length === 0 && (
        <div className="bg-white rounded-3xl p-8 text-center border-2 border-dashed border-emerald-200">
          <div className="text-5xl mb-3 opacity-50">📋</div>
          <p className="text-stone-500">還沒有任務，按上面的按鈕開始第一個案子！</p>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, onComplete, onDelete, done }) {
  return (
    <div className={`rounded-2xl p-4 shadow-md border-2 ${done ? 'bg-amber-50 border-amber-200' : 'bg-white border-emerald-100'} relative`}>
      <button onClick={onDelete}
        className="absolute top-3 right-3 w-6 h-6 rounded-full bg-stone-100 text-stone-400 hover:bg-rose-100 hover:text-rose-500 flex items-center justify-center">
        <X className="w-3 h-3" />
      </button>
      <div className="flex items-start gap-3 pr-8">
        <div className="text-3xl">{done ? '🏆' : '🎯'}</div>
        <div className="flex-1">
          <div className="font-black text-stone-800">{project.name}</div>
          <div className="text-xs text-stone-500 mt-0.5">客戶：{project.client || '未填寫'}</div>
          {project.description && <div className="text-sm text-stone-600 mt-2">{project.description}</div>}
          <div className="flex items-center gap-3 mt-3 text-xs">
            <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-700 font-bold">
              💰 ${parseInt(project.budget || 0).toLocaleString()}
            </span>
            <span className="text-stone-400">建立於 {project.createdAt}</span>
          </div>
          {!done && (
            <button onClick={onComplete}
              className="mt-3 w-full bg-emerald-400 hover:bg-emerald-500 text-white font-bold py-2 rounded-xl text-sm flex items-center justify-center gap-1">
              <Check className="w-4 h-4" /> 完成任務（領取獎勵）
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function TrophyTab({ company, employees, projects }) {
  const done = projects.filter((p) => p.status === 'done').length;
  const totalEarned = projects.filter((p) => p.status === 'done').reduce((s, p) => s + (parseInt(p.budget) || 0), 0);

  const trophies = [
    { id: 1, emoji: '🌱', title: '創業之光', desc: '建立公司', unlocked: !!company.name },
    { id: 2, emoji: '✨', title: '靈魂注入', desc: '填寫公司使命', unlocked: !!company.mission },
    { id: 3, emoji: '🤝', title: '招募新血', desc: '招募 1 位夥伴', unlocked: employees.length >= 1 },
    { id: 4, emoji: '👑', title: '小團隊上線', desc: '招募 3 位夥伴', unlocked: employees.length >= 3 },
    { id: 5, emoji: '🎯', title: '初試啼聲', desc: '完成 1 個案子', unlocked: done >= 1 },
    { id: 6, emoji: '🚀', title: '步上軌道', desc: '完成 5 個案子', unlocked: done >= 5 },
    { id: 7, emoji: '💰', title: '荷包滿滿', desc: '累積收入 $50,000', unlocked: totalEarned >= 50000 },
    { id: 8, emoji: '🏆', title: '行業翹楚', desc: '達到 LV.5', unlocked: company.level >= 5 },
  ];

  const unlockedCount = trophies.filter((t) => t.unlocked).length;

  return (
    <div className="space-y-4">
      <div className="text-center py-4">
        <div className="text-5xl mb-2">🏆</div>
        <h2 className="text-2xl font-black text-stone-800">成就殿堂</h2>
        <p className="text-stone-500 text-sm">已解鎖 {unlockedCount} / {trophies.length}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {trophies.map((t) => (
          <div key={t.id}
            className={`rounded-2xl p-4 text-center border-2 transition ${
              t.unlocked ? 'bg-gradient-to-br from-amber-100 to-orange-100 border-amber-300 shadow-md' : 'bg-stone-50 border-stone-200 opacity-60'
            }`}>
            <div className={`text-4xl mb-1 ${!t.unlocked && 'grayscale'}`}>{t.unlocked ? t.emoji : '🔒'}</div>
            <div className="font-black text-stone-800 text-sm">{t.title}</div>
            <div className="text-xs text-stone-500 mt-1">{t.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AddEmployeeModal({ onClose, onAdd }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        <div className="text-center mb-4">
          <div className="text-4xl mb-2">🤝</div>
          <h3 className="text-xl font-black text-stone-800">招募新夥伴</h3>
        </div>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="夥伴名字"
          className="w-full px-4 py-3 rounded-2xl bg-violet-50 border-2 border-transparent focus:border-violet-300 focus:outline-none mb-3" autoFocus />
        <input type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="職位（例如：設計師、行銷主任）"
          className="w-full px-4 py-3 rounded-2xl bg-violet-50 border-2 border-transparent focus:border-violet-300 focus:outline-none mb-4" />
        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 py-3 rounded-2xl bg-stone-100 text-stone-600 font-bold">取消</button>
          <button onClick={() => name.trim() && onAdd({ name, role: role || '夥伴' })} disabled={!name.trim()}
            className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-violet-400 to-purple-400 text-white font-bold disabled:opacity-40">
            加入隊伍
          </button>
        </div>
      </div>
    </div>
  );
}

function AddProjectModal({ onClose, onAdd }) {
  const [name, setName] = useState('');
  const [client, setClient] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
        <div className="text-center mb-4">
          <div className="text-4xl mb-2">🎯</div>
          <h3 className="text-xl font-black text-stone-800">接下新案子</h3>
        </div>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="案子名稱"
          className="w-full px-4 py-3 rounded-2xl bg-emerald-50 border-2 border-transparent focus:border-emerald-300 focus:outline-none mb-3" autoFocus />
        <input type="text" value={client} onChange={(e) => setClient(e.target.value)} placeholder="客戶名稱"
          className="w-full px-4 py-3 rounded-2xl bg-emerald-50 border-2 border-transparent focus:border-emerald-300 focus:outline-none mb-3" />
        <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="預算金額"
          className="w-full px-4 py-3 rounded-2xl bg-emerald-50 border-2 border-transparent focus:border-emerald-300 focus:outline-none mb-3" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="案子細節（選填）" rows={3}
          className="w-full px-4 py-3 rounded-2xl bg-emerald-50 border-2 border-transparent focus:border-emerald-300 focus:outline-none mb-4 resize-none" />
        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 py-3 rounded-2xl bg-stone-100 text-stone-600 font-bold">取消</button>
          <button onClick={() => name.trim() && onAdd({ name, client, budget, description })} disabled={!name.trim()}
            className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 text-white font-bold disabled:opacity-40">
            開始任務
          </button>
        </div>
      </div>
    </div>
  );
}
