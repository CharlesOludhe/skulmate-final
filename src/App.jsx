import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Bot,
  CalendarDays,
  Check,
  ChevronRight,
  CircleUserRound,
  Clock3,
  FileText,
  FolderOpen,
  GraduationCap,
  Highlighter,
  Home,
  LibraryBig,
  Lightbulb,
  ListChecks,
  Menu,
  MessageSquare,
  Moon,
  MoreVertical,
  PanelLeftClose,
  PenLine,
  Play,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  SunMedium,
  Target,
  Upload,
  X,
} from 'lucide-react';
import logoMark from '../assets/skulmate.png';

const libraries = [
  {
    id: 'business-law',
    title: 'Business Law',
    faculty: 'Business Studies',
    code: 'BLW 204',
    progress: 68,
    streak: 7,
    exam: 'Mar 28',
    color: 'from-blue-600 to-violet-600',
    accent: 'text-blue-300',
    units: [
      { title: 'Contract Formation', progress: 68, status: 'Active' },
      { title: 'Consideration', progress: 42, status: 'Next' },
      { title: 'Capacity to Contract', progress: 18, status: 'Queued' },
      { title: 'Legality of Object', progress: 0, status: 'Queued' },
    ],
    resources: [
      {
        id: 'bl-notes',
        name: 'Business Law - Lecture Notes.pdf',
        type: 'PDF',
        size: '2.4 MB',
        updated: 'Today',
        unit: 'Unit 2',
        status: 'Analyzed',
      },
      {
        id: 'bl-cat',
        name: 'CAT 1 - Business Law.pdf',
        type: 'PDF',
        size: '1.6 MB',
        updated: 'Yesterday',
        unit: 'Past Papers',
        status: 'Ready',
      },
      {
        id: 'bl-diagrams',
        name: 'Contract Law Diagrams.jpg',
        type: 'Image',
        size: '780 KB',
        updated: '2 days ago',
        unit: 'Unit 2',
        status: 'Ready',
      },
      {
        id: 'bl-cases',
        name: 'Important Cases.docx',
        type: 'DOCX',
        size: '120 KB',
        updated: 'Jun 4',
        unit: 'Cases',
        status: 'Queued',
      },
    ],
    chats: [
      { id: 'consideration', title: 'Consideration revision', messages: 12 },
      { id: 'cat-prep', title: 'CAT 1 practice', messages: 7 },
      { id: 'case-law', title: 'Case law examples', messages: 4 },
    ],
  },
  {
    id: 'financial-accounting',
    title: 'Financial Accounting',
    faculty: 'Business Studies',
    code: 'ACC 101',
    progress: 51,
    streak: 4,
    exam: 'Apr 4',
    color: 'from-emerald-500 to-cyan-500',
    accent: 'text-emerald-300',
    units: [
      { title: 'Introduction to Accounting', progress: 50, status: 'Active' },
      { title: 'Source Documents', progress: 34, status: 'Next' },
      { title: 'Trial Balance', progress: 12, status: 'Queued' },
    ],
    resources: [
      {
        id: 'acc-intro',
        name: 'Accounting Unit 1 Notes.pdf',
        type: 'PDF',
        size: '3.1 MB',
        updated: 'Today',
        unit: 'Unit 1',
        status: 'Analyzed',
      },
      {
        id: 'acc-past',
        name: 'Financial Accounting Past Paper.pdf',
        type: 'PDF',
        size: '2.2 MB',
        updated: 'Jun 5',
        unit: 'Past Papers',
        status: 'Ready',
      },
    ],
    chats: [{ id: 'accounting-basics', title: 'Accounting basics', messages: 5 }],
  },
  {
    id: 'communication-skills',
    title: 'Communication Skills',
    faculty: 'General Studies',
    code: 'COM 110',
    progress: 24,
    streak: 2,
    exam: 'Apr 9',
    color: 'from-fuchsia-500 to-purple-600',
    accent: 'text-fuchsia-300',
    units: [
      { title: 'Business Correspondence', progress: 24, status: 'Active' },
      { title: 'Report Writing', progress: 8, status: 'Next' },
      { title: 'Presentation Skills', progress: 0, status: 'Queued' },
    ],
    resources: [
      {
        id: 'com-guide',
        name: 'Communication Skills Handbook.pdf',
        type: 'PDF',
        size: '1.9 MB',
        updated: 'Jun 3',
        unit: 'Unit 1',
        status: 'Ready',
      },
    ],
    chats: [{ id: 'report-writing', title: 'Report writing help', messages: 3 }],
  },
];

const weeklyPlan = [
  {
    day: 'Mon',
    title: 'Business Law - Unit 2',
    topic: 'Contract Formation',
    duration: '45 min',
    done: true,
    libraryId: 'business-law',
  },
  {
    day: 'Tue',
    title: 'Financial Accounting - Unit 1',
    topic: 'Introduction to Accounting',
    duration: '60 min',
    done: false,
    libraryId: 'financial-accounting',
  },
  {
    day: 'Wed',
    title: 'Business Law - Past Paper',
    topic: 'CAT 1 timed practice',
    duration: '50 min',
    done: false,
    libraryId: 'business-law',
  },
  {
    day: 'Thu',
    title: 'Communication Skills',
    topic: 'Business Correspondence',
    duration: '30 min',
    done: false,
    libraryId: 'communication-skills',
  },
  {
    day: 'Fri',
    title: 'Business Law - Flashcards',
    topic: 'Consideration and capacity',
    duration: '25 min',
    done: false,
    libraryId: 'business-law',
  },
];

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'libraries', label: 'Libraries', icon: LibraryBig },
  { id: 'learn', label: 'AI Learn', icon: Bot },
  { id: 'planner', label: 'Planner', icon: CalendarDays },
  { id: 'profile', label: 'Profile', icon: CircleUserRound },
];

const aiMessages = [
  {
    role: 'assistant',
    text:
      'I am focused on your Business Law library. I can use your notes, past paper, and diagrams to explain topics, create revision plans, or test you.',
  },
  {
    role: 'user',
    text: 'Explain consideration like I am preparing for CAT 1.',
  },
  {
    role: 'assistant',
    text:
      'Consideration is the value each side gives in a contract. For CAT 1, remember three checks: it must be sufficient, it must move from the promisee, and it is usually not valid if it is past consideration.',
  },
];

function App() {
  const [theme, setTheme] = useState('dark');
  const [signedIn, setSignedIn] = useState(false);
  const [activeView, setActiveView] = useState('home');
  const [selectedLibraryId, setSelectedLibraryId] = useState('business-law');
  const [readerResourceId, setReaderResourceId] = useState('bl-notes');
  const [mobileLibraryPanel, setMobileLibraryPanel] = useState(false);
  const [checkedPlan, setCheckedPlan] = useState(() =>
    Object.fromEntries(weeklyPlan.map((task, index) => [index, task.done])),
  );
  const [chatMessages, setChatMessages] = useState(aiMessages);
  const [chatDraft, setChatDraft] = useState('');

  const selectedLibrary = useMemo(
    () => libraries.find((library) => library.id === selectedLibraryId) ?? libraries[0],
    [selectedLibraryId],
  );

  const readerResource =
    selectedLibrary.resources.find((resource) => resource.id === readerResourceId) ??
    selectedLibrary.resources[0];

  const unreadTasks = weeklyPlan.filter((_, index) => !checkedPlan[index]).length;

  function openLibrary(libraryId) {
    setSelectedLibraryId(libraryId);
    setActiveView('library-detail');
    setMobileLibraryPanel(false);
  }

  function openReader(resourceId, libraryId = selectedLibraryId) {
    setSelectedLibraryId(libraryId);
    setReaderResourceId(resourceId);
    setActiveView('reader');
  }

  function openAiForLibrary(libraryId) {
    setSelectedLibraryId(libraryId);
    setActiveView('learn');
    setMobileLibraryPanel(false);
  }

  function sendChatMessage(event) {
    event.preventDefault();
    const cleanDraft = chatDraft.trim();
    if (!cleanDraft) return;

    setChatMessages((messages) => [
      ...messages,
      { role: 'user', text: cleanDraft },
      {
        role: 'assistant',
        text: `I will answer using your ${selectedLibrary.title} library. For the frontend demo, this response shows how library-scoped AI will feel once real document search is connected.`,
      },
    ]);
    setChatDraft('');
  }

  if (!signedIn) {
    return (
      <main data-theme={theme} className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))]">
        <LoginFlow
          theme={theme}
          onThemeChange={setTheme}
          onEnter={() => setSignedIn(true)}
        />
      </main>
    );
  }

  return (
    <main
      data-theme={theme}
      className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))]"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-[1560px]">
        <DesktopSidebar
          activeView={activeView}
          setActiveView={setActiveView}
          theme={theme}
          setTheme={setTheme}
        />

        <section className="flex min-h-screen flex-1 flex-col pb-24 lg:pb-0">
          <TopBar
            selectedLibrary={selectedLibrary}
            activeView={activeView}
            unreadTasks={unreadTasks}
            theme={theme}
            setTheme={setTheme}
          />

          <div className="flex-1 px-4 pb-6 pt-2 sm:px-6 lg:px-8 lg:pb-8">
            {activeView === 'home' && (
              <HomePage
                selectedLibrary={selectedLibrary}
                libraries={libraries}
                checkedPlan={checkedPlan}
                setCheckedPlan={setCheckedPlan}
                openLibrary={openLibrary}
                openReader={openReader}
                openAiForLibrary={openAiForLibrary}
                setActiveView={setActiveView}
              />
            )}

            {activeView === 'libraries' && (
              <LibrariesPage
                libraries={libraries}
                selectedLibraryId={selectedLibraryId}
                openLibrary={openLibrary}
                openAiForLibrary={openAiForLibrary}
              />
            )}

            {activeView === 'library-detail' && (
              <LibraryDetailPage
                library={selectedLibrary}
                onBack={() => setActiveView('libraries')}
                openReader={openReader}
                openAiForLibrary={openAiForLibrary}
                setActiveView={setActiveView}
              />
            )}

            {activeView === 'learn' && (
              <AiLearnPage
                libraries={libraries}
                selectedLibrary={selectedLibrary}
                setSelectedLibraryId={setSelectedLibraryId}
                mobileLibraryPanel={mobileLibraryPanel}
                setMobileLibraryPanel={setMobileLibraryPanel}
                chatMessages={chatMessages}
                chatDraft={chatDraft}
                setChatDraft={setChatDraft}
                sendChatMessage={sendChatMessage}
                openReader={openReader}
              />
            )}

            {activeView === 'planner' && (
              <PlannerPage
                libraries={libraries}
                checkedPlan={checkedPlan}
                setCheckedPlan={setCheckedPlan}
                openAiForLibrary={openAiForLibrary}
              />
            )}

            {activeView === 'reader' && (
              <PdfReaderPage
                library={selectedLibrary}
                resource={readerResource}
                onBack={() => setActiveView('library-detail')}
                openAiForLibrary={openAiForLibrary}
              />
            )}

            {activeView === 'profile' && (
              <ProfilePage
                theme={theme}
                setTheme={setTheme}
                setSignedIn={setSignedIn}
              />
            )}
          </div>
        </section>
      </div>

      <MobileNav activeView={activeView} setActiveView={setActiveView} />
    </main>
  );
}

function LoginFlow({ theme, onThemeChange, onEnter }) {
  const [step, setStep] = useState('login');

  return (
    <section className="grid min-h-screen lg:grid-cols-[0.96fr_1.04fr]">
      <div className="relative hidden overflow-hidden border-r border-white/10 bg-ink-950 lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(25,111,255,0.35),transparent_28rem),radial-gradient(circle_at_78%_70%,rgba(124,58,237,0.22),transparent_28rem)]" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <LogoLockup />
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-2 text-sm text-blue-100">
              <Sparkles size={16} />
              AI-first learning workspace
            </div>
            <h1 className="text-5xl font-semibold tracking-normal text-white xl:text-6xl">
              Organize your schoolwork. Learn faster with AI.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-300">
              Build libraries for your units, revise from your own resources, and keep your
              weekly study plan moving.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              ['Libraries', 'Unit folders and resources'],
              ['AI Learn', 'Scoped chats and practice'],
              ['Planner', 'Weekly revision rhythm'],
            ].map(([title, body]) => (
              <div key={title} className="glass-panel rounded-2xl p-4">
                <p className="font-semibold text-white">{title}</p>
                <p className="mt-1 text-sm leading-5 text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-h-screen items-center justify-center px-4 py-6 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-7 flex items-center justify-between lg:hidden">
            <LogoLockup compact />
            <ThemeButton theme={theme} setTheme={onThemeChange} />
          </div>

          <div className="glass-panel rounded-[2rem] p-5 sm:p-6">
            {step === 'login' ? (
              <div>
                <div className="mb-7 flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-300">Welcome back</p>
                    <h2 className="mt-1 text-3xl font-semibold">Sign in to Skulmate</h2>
                  </div>
                  <div className="hidden lg:block">
                    <ThemeButton theme={theme} setTheme={onThemeChange} />
                  </div>
                </div>

                <label className="block text-sm font-medium text-[rgb(var(--muted))]">
                  School email
                </label>
                <input
                  className="mt-2 w-full rounded-2xl border border-[rgba(var(--line),0.75)] bg-[rgba(var(--surface-2),0.72)] px-4 py-3 text-[rgb(var(--text))] outline-none transition focus:border-blue-400"
                  defaultValue="charles@student.ntc.ac.ke"
                />

                <label className="mt-4 block text-sm font-medium text-[rgb(var(--muted))]">
                  Password
                </label>
                <input
                  type="password"
                  className="mt-2 w-full rounded-2xl border border-[rgba(var(--line),0.75)] bg-[rgba(var(--surface-2),0.72)] px-4 py-3 text-[rgb(var(--text))] outline-none transition focus:border-blue-400"
                  defaultValue="skulmate"
                />

                <button
                  onClick={() => setStep('profile')}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-glow transition hover:bg-blue-500"
                >
                  Continue
                  <ChevronRight size={18} />
                </button>

                <button
                  onClick={onEnter}
                  className="mt-3 w-full rounded-2xl border border-[rgba(var(--line),0.75)] px-5 py-3.5 font-semibold text-[rgb(var(--text))] transition hover:border-blue-400/70"
                >
                  Enter demo workspace
                </button>
              </div>
            ) : (
              <div>
                <button
                  onClick={() => setStep('login')}
                  className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(var(--line),0.75)]"
                  aria-label="Back to login"
                >
                  <ArrowLeft size={18} />
                </button>
                <p className="text-sm font-medium text-blue-300">Student setup</p>
                <h2 className="mt-1 text-3xl font-semibold">Your learning profile</h2>

                <div className="mt-6 space-y-4">
                  <Field label="School" value="Nairobi Technical College" />
                  <Field label="Faculty" value="Business Studies" />
                  <Field label="Course / Program" value="Business Law" />
                  <div>
                    <label className="block text-sm font-medium text-[rgb(var(--muted))]">
                      Year
                    </label>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {['Year 1', 'Year 2', 'Year 3', 'Year 4'].map((year) => (
                        <button
                          key={year}
                          className={`rounded-2xl border px-3 py-2 text-sm font-medium ${
                            year === 'Year 2'
                              ? 'border-blue-400 bg-blue-600 text-white'
                              : 'border-[rgba(var(--line),0.75)] text-[rgb(var(--muted))]'
                          }`}
                        >
                          {year}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={onEnter}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-glow transition hover:bg-blue-500"
                >
                  Go to Home
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function DesktopSidebar({ activeView, setActiveView, theme, setTheme }) {
  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface),0.72)] px-4 py-5 backdrop-blur-xl lg:block">
      <div className="flex h-full flex-col">
        <LogoLockup />

        <nav className="mt-9 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              activeView === item.id ||
              (item.id === 'libraries' && ['library-detail', 'reader'].includes(activeView));

            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                  active
                    ? 'bg-blue-600 text-white shadow-glow'
                    : 'text-[rgb(var(--muted))] hover:bg-[rgba(var(--surface-2),0.86)] hover:text-[rgb(var(--text))]'
                }`}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3">
          <div className="soft-panel rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-300">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold">Skulmate AI</p>
                <p className="text-xs text-[rgb(var(--muted))]">Frontend MVP</p>
              </div>
            </div>
          </div>
          <button className="flex w-full items-center justify-between rounded-2xl border border-[rgba(var(--line),0.72)] px-4 py-3 text-sm font-semibold">
            <span className="flex items-center gap-2">
              <Settings size={17} />
              Settings
            </span>
            <ChevronRight size={16} className="text-[rgb(var(--muted))]" />
          </button>
          <ThemeButton theme={theme} setTheme={setTheme} full />
        </div>
      </div>
    </aside>
  );
}

function TopBar({ selectedLibrary, activeView, unreadTasks, theme, setTheme }) {
  const titleMap = {
    home: 'Home',
    libraries: 'Libraries',
    'library-detail': selectedLibrary.title,
    learn: 'AI Learn',
    planner: 'Planner',
    reader: 'PDF Reader',
    profile: 'Profile',
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[rgba(var(--line),0.58)] bg-[rgba(var(--bg),0.78)] px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-300 lg:hidden">
            Skulmate
          </p>
          <h1 className="truncate text-xl font-semibold sm:text-2xl">{titleMap[activeView]}</h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center rounded-2xl border border-[rgba(var(--line),0.72)] bg-[rgba(var(--surface),0.62)] px-3 py-2 text-sm text-[rgb(var(--muted))] md:flex">
            <Search size={16} className="mr-2" />
            Search libraries, notes, chats
          </div>
          <ThemeButton theme={theme} setTheme={setTheme} compactOnly />
          <button
            className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.72)] bg-[rgba(var(--surface),0.62)]"
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadTasks > 0 && (
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-blue-500 ring-2 ring-[rgb(var(--bg))]" />
            )}
          </button>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.72)] bg-[rgba(var(--surface),0.62)]"
            aria-label="Profile"
          >
            <CircleUserRound size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}

function HomePage({
  selectedLibrary,
  libraries,
  checkedPlan,
  setCheckedPlan,
  openLibrary,
  openReader,
  openAiForLibrary,
  setActiveView,
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <div className="space-y-5">
        <section className="glass-panel overflow-hidden rounded-[1.75rem] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-blue-300">Good morning, Charles</p>
              <h2 className="mt-1 text-3xl font-semibold sm:text-4xl">Keep your revision moving.</h2>
            </div>
            <div className="rounded-2xl border border-orange-400/25 bg-orange-400/10 px-4 py-3 text-center">
              <p className="text-2xl font-semibold text-orange-300">7</p>
              <p className="text-xs font-medium text-[rgb(var(--muted))]">Day streak</p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className={`rounded-[1.5rem] bg-gradient-to-br ${selectedLibrary.color} p-5 text-white shadow-glow`}>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-white/14 px-3 py-1 text-xs font-semibold">
                  Next Exam
                </span>
                <span className="text-sm font-semibold">{selectedLibrary.exam}</span>
              </div>
              <h3 className="mt-5 text-3xl font-semibold">{selectedLibrary.title}</h3>
              <p className="mt-1 text-white/82">{selectedLibrary.units[0].title}</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <MetricPill icon={CalendarDays} label="Days left" value="12" />
                <MetricPill icon={FileText} label="Resources" value={selectedLibrary.resources.length} />
              </div>
              <button
                onClick={() => openAiForLibrary(selectedLibrary.id)}
                className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                <Play size={18} fill="currentColor" />
                Continue Learning
              </button>
            </div>

            <ProgressDial progress={selectedLibrary.progress} label="Revision Progress" />
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <PlanPreview checkedPlan={checkedPlan} setCheckedPlan={setCheckedPlan} setActiveView={setActiveView} />
          <QuickActions
            selectedLibrary={selectedLibrary}
            openReader={openReader}
            openAiForLibrary={openAiForLibrary}
            setActiveView={setActiveView}
          />
        </section>

        <section className="glass-panel rounded-[1.75rem] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent Resources</h2>
            <button
              onClick={() => setActiveView('libraries')}
              className="text-sm font-semibold text-blue-300"
            >
              See all
            </button>
          </div>
          <div className="space-y-3">
            {libraries.flatMap((library) =>
              library.resources.slice(0, 2).map((resource) => (
                <ResourceRow
                  key={`${library.id}-${resource.id}`}
                  resource={resource}
                  library={library}
                  onOpen={() => openReader(resource.id, library.id)}
                  onAi={() => openAiForLibrary(library.id)}
                />
              )),
            ).slice(0, 4)}
          </div>
        </section>
      </div>

      <aside className="space-y-5">
        <section className="glass-panel rounded-[1.75rem] p-5">
          <div className="flex items-center gap-3">
            <div className="brand-ring h-14 w-14 overflow-hidden rounded-2xl bg-black">
              <img src={logoMark} alt="" className="h-full w-full object-cover" />
            </div>
            <div>
              <h2 className="font-semibold">Skulmate AI</h2>
              <p className="text-sm text-[rgb(var(--muted))]">Focused on your libraries</p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {[
              ['Summaries ready', '3 files'],
              ['Practice questions', '156 solved'],
              ['Strong topic', 'Offer & Acceptance'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl bg-[rgba(var(--surface-2),0.7)] px-4 py-3">
                <span className="text-sm text-[rgb(var(--muted))]">{label}</span>
                <span className="text-sm font-semibold">{value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-[1.75rem] p-5">
          <h2 className="text-xl font-semibold">Libraries</h2>
          <div className="mt-4 space-y-3">
            {libraries.map((library) => (
              <button
                key={library.id}
                onClick={() => openLibrary(library.id)}
                className="flex w-full items-center gap-3 rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.52)] p-3 text-left transition hover:border-blue-400/60"
              >
                <LibraryBadge library={library} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{library.title}</p>
                  <p className="text-xs text-[rgb(var(--muted))]">{library.resources.length} resources</p>
                </div>
                <span className="text-sm font-semibold text-blue-300">{library.progress}%</span>
              </button>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}

function LibrariesPage({ libraries, selectedLibraryId, openLibrary, openAiForLibrary }) {
  return (
    <div className="space-y-5">
      <section className="glass-panel rounded-[1.75rem] p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-300">Libraries</p>
            <h2 className="mt-1 text-3xl font-semibold">Your study source of truth</h2>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-glow">
            <Upload size={18} />
            Upload Resource
          </button>
        </div>

        <div className="mt-5 flex items-center rounded-2xl border border-[rgba(var(--line),0.72)] bg-[rgba(var(--surface-2),0.55)] px-4 py-3 text-[rgb(var(--muted))]">
          <Search size={18} className="mr-3 shrink-0" />
          <input
            className="w-full bg-transparent text-[rgb(var(--text))] outline-none placeholder:text-[rgb(var(--muted))]"
            placeholder="Search by unit, resource, topic, or past paper"
          />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {libraries.map((library) => (
          <LibraryCard
            key={library.id}
            library={library}
            active={library.id === selectedLibraryId}
            onOpen={() => openLibrary(library.id)}
            onAi={() => openAiForLibrary(library.id)}
          />
        ))}
      </section>
    </div>
  );
}

function LibraryDetailPage({ library, onBack, openReader, openAiForLibrary, setActiveView }) {
  return (
    <div className="space-y-5">
      <section className="glass-panel rounded-[1.75rem] p-5 sm:p-6">
        <button
          onClick={onBack}
          className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(var(--line),0.75)]"
          aria-label="Back to libraries"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
          <div>
            <div className="flex items-center gap-3">
              <LibraryBadge library={library} large />
              <div>
                <p className="text-sm font-semibold text-blue-300">{library.code}</p>
                <h2 className="text-3xl font-semibold">{library.title}</h2>
              </div>
            </div>
            <p className="mt-4 max-w-2xl text-[rgb(var(--muted))]">
              {library.resources.length} resources connected to AI revision, practice questions,
              flashcards, and your weekly plan.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={() => openAiForLibrary(library.id)}
                className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-glow"
              >
                <Bot size={18} />
                Ask Skulmate AI
              </button>
              <button
                onClick={() => setActiveView('planner')}
                className="inline-flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-400/10 px-5 py-3 font-semibold text-emerald-200"
              >
                <Sparkles size={18} />
                AI Plan Revision
              </button>
              <button
                onClick={() => setActiveView('planner')}
                className="inline-flex items-center gap-2 rounded-2xl border border-[rgba(var(--line),0.75)] px-5 py-3 font-semibold"
              >
                <ListChecks size={18} />
                Manual Task
              </button>
              <button className="inline-flex items-center gap-2 rounded-2xl border border-[rgba(var(--line),0.75)] px-5 py-3 font-semibold">
                <Upload size={18} />
                Add Resource
              </button>
            </div>
          </div>
          <ProgressDial progress={library.progress} label="Library Progress" compact />
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <section className="glass-panel rounded-[1.75rem] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Resources</h2>
            <button className="rounded-xl border border-[rgba(var(--line),0.75)] p-2" aria-label="More resource actions">
              <MoreVertical size={18} />
            </button>
          </div>
          <div className="space-y-3">
            {library.resources.map((resource) => (
              <ResourceRow
                key={resource.id}
                resource={resource}
                library={library}
                onOpen={() => openReader(resource.id, library.id)}
                onAi={() => openAiForLibrary(library.id)}
              />
            ))}
          </div>
        </section>

        <aside className="space-y-5">
          <section className="glass-panel rounded-[1.75rem] p-5">
            <h2 className="text-xl font-semibold">Units</h2>
            <div className="mt-4 space-y-3">
              {library.units.map((unit) => (
                <div key={unit.title} className="rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.52)] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{unit.title}</p>
                      <p className="text-xs text-[rgb(var(--muted))]">{unit.status}</p>
                    </div>
                    <span className="text-sm font-semibold text-blue-300">{unit.progress}%</span>
                  </div>
                  <ProgressBar value={unit.progress} className="mt-3" />
                </div>
              ))}
            </div>
          </section>

          <section className="glass-panel rounded-[1.75rem] p-5">
            <h2 className="text-xl font-semibold">AI Chats</h2>
            <div className="mt-4 space-y-3">
              {library.chats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => openAiForLibrary(library.id)}
                  className="flex w-full items-center gap-3 rounded-2xl bg-[rgba(var(--surface-2),0.62)] p-3 text-left"
                >
                  <MessageSquare size={18} className="text-blue-300" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{chat.title}</p>
                    <p className="text-xs text-[rgb(var(--muted))]">{chat.messages} messages</p>
                  </div>
                  <ChevronRight size={16} className="text-[rgb(var(--muted))]" />
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function LegacyAiLearnPage({
  libraries,
  selectedLibrary,
  setSelectedLibraryId,
  mobileLibraryPanel,
  setMobileLibraryPanel,
  chatMessages,
  chatDraft,
  setChatDraft,
  sendChatMessage,
  openReader,
}) {
  return (
    <div className="grid min-h-[calc(100vh-6.5rem)] gap-5 xl:grid-cols-[300px_1fr_340px]">
      <LibraryRail
        libraries={libraries}
        selectedLibrary={selectedLibrary}
        setSelectedLibraryId={setSelectedLibraryId}
        className="hidden xl:block"
      />

      <section className="glass-panel flex min-h-[74vh] flex-col overflow-hidden rounded-[1.75rem]">
        <div className="flex items-center justify-between border-b border-[rgba(var(--line),0.62)] p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setMobileLibraryPanel(true)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.75)] xl:hidden"
              aria-label="Open libraries"
            >
              <Menu size={18} />
            </button>
            <LibraryBadge library={selectedLibrary} />
            <div className="min-w-0">
              <p className="truncate font-semibold">{selectedLibrary.title}</p>
              <p className="truncate text-sm text-[rgb(var(--muted))]">
                AI scope: {selectedLibrary.resources.length} resources
              </p>
            </div>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white" aria-label="New chat">
            <Plus size={20} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {chatMessages.map((message, index) => (
            <ChatBubble key={`${message.role}-${index}`} message={message} />
          ))}
        </div>

        <div className="border-t border-[rgba(var(--line),0.62)] p-4 sm:p-5">
          <div className="mb-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {['Summarize Unit 2', 'Generate quiz', 'Create flashcards', 'Plan this week'].map((action) => (
              <button
                key={action}
                onClick={() => setChatDraft(action)}
                className="shrink-0 rounded-full border border-[rgba(var(--line),0.72)] px-3 py-2 text-sm font-medium text-[rgb(var(--muted))] transition hover:border-blue-400 hover:text-[rgb(var(--text))]"
              >
                {action}
              </button>
            ))}
          </div>
          <form data-testid="ai-chat-form" onSubmit={sendChatMessage} className="flex gap-2">
            <input
              data-testid="ai-chat-input"
              value={chatDraft}
              onChange={(event) => setChatDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  sendChatMessage(event);
                }
              }}
              className="min-w-0 flex-1 rounded-2xl border border-[rgba(var(--line),0.75)] bg-[rgba(var(--surface-2),0.72)] px-4 py-3 text-[rgb(var(--text))] outline-none focus:border-blue-400"
              placeholder={`Ask about ${selectedLibrary.title}`}
            />
            <button
              data-testid="ai-chat-send"
              type="submit"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-glow"
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </form>
        </div>
      </section>

      <aside className="space-y-5">
        <section className="glass-panel rounded-[1.75rem] p-5">
          <h2 className="text-xl font-semibold">Library Context</h2>
          <div className="mt-4 space-y-3">
            {selectedLibrary.resources.slice(0, 3).map((resource) => (
              <button
                key={resource.id}
                onClick={() => openReader(resource.id, selectedLibrary.id)}
                className="flex w-full items-center gap-3 rounded-2xl bg-[rgba(var(--surface-2),0.62)] p-3 text-left"
              >
                <FileBadge type={resource.type} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{resource.name}</p>
                  <p className="text-xs text-[rgb(var(--muted))]">{resource.status}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-[1.75rem] p-5">
          <h2 className="text-xl font-semibold">AI Tools</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              [Lightbulb, 'Explain'],
              [ListChecks, 'Practice'],
              [BookOpen, 'Flashcards'],
              [CalendarDays, 'Plan'],
            ].map(([Icon, label]) => (
              <button
                key={label}
                onClick={() => setChatDraft(label)}
                className="rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.55)] p-4 text-left transition hover:border-blue-400/60"
              >
                <Icon size={20} className="text-blue-300" />
                <p className="mt-3 text-sm font-semibold">{label}</p>
              </button>
            ))}
          </div>
        </section>
      </aside>

      {mobileLibraryPanel && (
        <div className="fixed inset-0 z-50 bg-black/55 p-4 backdrop-blur-sm xl:hidden">
          <div className="glass-panel h-full overflow-y-auto rounded-[1.75rem] p-4">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Libraries</h2>
              <button
                onClick={() => setMobileLibraryPanel(false)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.75)]"
                aria-label="Close libraries"
              >
                <X size={18} />
              </button>
            </div>
            <LibraryRail
              libraries={libraries}
              selectedLibrary={selectedLibrary}
              setSelectedLibraryId={(id) => {
                setSelectedLibraryId(id);
                setMobileLibraryPanel(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function AiLearnPage({
  libraries,
  selectedLibrary,
  setSelectedLibraryId,
  mobileLibraryPanel,
  setMobileLibraryPanel,
  chatMessages,
  chatDraft,
  setChatDraft,
  sendChatMessage,
  openReader,
}) {
  const [mobileContextOpen, setMobileContextOpen] = useState(false);
  const [activeChatId, setActiveChatId] = useState(selectedLibrary.chats[0]?.id ?? 'new-chat');
  const activeChat =
    selectedLibrary.chats.find((chat) => chat.id === activeChatId) ?? selectedLibrary.chats[0];
  const studyActions = ['Summarize Unit 2', 'Generate quiz', 'Create flashcards', 'Plan this week'];

  function selectLibrary(libraryId) {
    const nextLibrary = libraries.find((library) => library.id === libraryId);
    setSelectedLibraryId(libraryId);
    setActiveChatId(nextLibrary?.chats[0]?.id ?? 'new-chat');
  }

  return (
    <div className="grid min-h-[calc(100svh-8rem)] gap-4 xl:grid-cols-[320px_minmax(0,1fr)_340px]">
      <StudyWorkspaceRail
        libraries={libraries}
        selectedLibrary={selectedLibrary}
        setSelectedLibraryId={selectLibrary}
        activeChatId={activeChat?.id}
        setActiveChatId={setActiveChatId}
        className="hidden xl:flex"
      />

      <section className="glass-panel flex min-h-[calc(100svh-8rem)] flex-col overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem] xl:min-h-[calc(100vh-8rem)]">
        <div className="border-b border-[rgba(var(--line),0.62)] p-3 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <button
                onClick={() => setMobileLibraryPanel(true)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.75)] xl:hidden"
                aria-label="Open libraries and chats"
              >
                <Menu size={18} />
              </button>
              <LibraryBadge library={selectedLibrary} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-blue-300">Skulmate AI</p>
                <h2 className="truncate text-base font-semibold sm:text-lg">
                  {selectedLibrary.title}
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileContextOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.75)] xl:hidden"
                aria-label="Open resources and tools"
              >
                <FolderOpen size={18} />
              </button>
              <button
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-glow"
                aria-label="New chat"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              AI scope: {selectedLibrary.resources.length} resources
            </span>
            {selectedLibrary.resources.map((resource) => (
              <button
                key={resource.id}
                onClick={() => openReader(resource.id, selectedLibrary.id)}
                className="shrink-0 rounded-full border border-[rgba(var(--line),0.72)] bg-[rgba(var(--surface-2),0.58)] px-3 py-1.5 text-xs font-semibold text-[rgb(var(--muted))] transition hover:border-blue-400 hover:text-[rgb(var(--text))]"
              >
                {resource.name.replace(/\.(pdf|jpg|docx)$/i, '')}
              </button>
            ))}
          </div>

          <div className="mt-2 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar xl:hidden">
            {selectedLibrary.chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setActiveChatId(chat.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                  activeChat?.id === chat.id
                    ? 'bg-blue-600 text-white shadow-glow'
                    : 'border border-[rgba(var(--line),0.72)] text-[rgb(var(--muted))]'
                }`}
              >
                {chat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-3 py-4 sm:p-5">
          <div className="mx-auto max-w-xl rounded-3xl border border-blue-400/20 bg-blue-600/10 px-4 py-3 text-center">
            <p className="text-sm font-semibold text-blue-200">
              {activeChat?.title ?? 'New study chat'}
            </p>
            <p className="mt-1 text-xs leading-5 text-[rgb(var(--muted))]">
              This conversation stays inside {selectedLibrary.title} and uses its resources as
              study context.
            </p>
          </div>

          {chatMessages.map((message, index) => (
            <ChatBubble key={`${message.role}-${index}`} message={message} />
          ))}
        </div>

        <div className="border-t border-[rgba(var(--line),0.62)] bg-[rgba(var(--bg),0.72)] p-3 backdrop-blur-xl sm:p-5">
          <div className="mb-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {studyActions.map((action) => (
              <button
                key={action}
                onClick={() => setChatDraft(action)}
                className="shrink-0 rounded-full border border-[rgba(var(--line),0.72)] bg-[rgba(var(--surface-2),0.46)] px-3 py-2 text-sm font-medium text-[rgb(var(--muted))] transition hover:border-blue-400 hover:text-[rgb(var(--text))]"
              >
                {action}
              </button>
            ))}
          </div>
          <form
            data-testid="ai-chat-form"
            onSubmit={sendChatMessage}
            className="flex items-end gap-2"
          >
            <button
              type="button"
              onClick={() => setMobileContextOpen(true)}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.72)] text-[rgb(var(--muted))]"
              aria-label="Attach or view resources"
            >
              <Plus size={20} />
            </button>
            <textarea
              data-testid="ai-chat-input"
              value={chatDraft}
              rows={1}
              onChange={(event) => setChatDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey) {
                  sendChatMessage(event);
                }
              }}
              className="max-h-32 min-h-12 min-w-0 flex-1 resize-none rounded-2xl border border-[rgba(var(--line),0.75)] bg-[rgba(var(--surface-2),0.72)] px-4 py-3 text-[rgb(var(--text))] outline-none focus:border-blue-400"
              placeholder={`Ask about ${selectedLibrary.title}`}
            />
            <button
              data-testid="ai-chat-send"
              type="submit"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-glow"
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </form>
        </div>
      </section>

      <AiContextPanel
        selectedLibrary={selectedLibrary}
        activeChat={activeChat}
        openReader={openReader}
        setChatDraft={setChatDraft}
        className="hidden xl:block"
      />

      {mobileLibraryPanel && (
        <div className="fixed inset-0 z-50 bg-black/55 p-3 backdrop-blur-sm xl:hidden">
          <div className="glass-panel h-full overflow-y-auto rounded-[1.5rem] p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-300">Study workspace</p>
                <h2 className="text-xl font-semibold">Libraries & chats</h2>
              </div>
              <button
                onClick={() => setMobileLibraryPanel(false)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.75)]"
                aria-label="Close libraries"
              >
                <X size={18} />
              </button>
            </div>
            <StudyWorkspaceRail
              libraries={libraries}
              selectedLibrary={selectedLibrary}
              setSelectedLibraryId={(id) => {
                selectLibrary(id);
                setMobileLibraryPanel(false);
              }}
              activeChatId={activeChat?.id}
              setActiveChatId={(id) => {
                setActiveChatId(id);
                setMobileLibraryPanel(false);
              }}
              compact
            />
          </div>
        </div>
      )}

      {mobileContextOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/55 p-3 backdrop-blur-sm xl:hidden">
          <div className="glass-panel max-h-[86svh] w-full overflow-y-auto rounded-[1.5rem] p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-300">Study context</p>
                <h2 className="text-xl font-semibold">{selectedLibrary.title}</h2>
              </div>
              <button
                onClick={() => setMobileContextOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.75)]"
                aria-label="Close study context"
              >
                <X size={18} />
              </button>
            </div>
            <AiContextPanel
              selectedLibrary={selectedLibrary}
              activeChat={activeChat}
              openReader={openReader}
              setChatDraft={(draft) => {
                setChatDraft(draft);
                setMobileContextOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function StudyWorkspaceRail({
  libraries,
  selectedLibrary,
  setSelectedLibraryId,
  activeChatId,
  setActiveChatId,
  compact = false,
  className = '',
}) {
  return (
    <aside
      className={`${
        compact ? 'flex flex-col' : 'glass-panel flex flex-col rounded-[1.5rem] p-4'
      } ${className}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-300">Workspace</p>
          <h2 className="text-xl font-semibold">Libraries</h2>
        </div>
        {!compact && (
          <button
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(var(--line),0.72)]"
            aria-label="Collapse libraries"
          >
            <PanelLeftClose size={17} />
          </button>
        )}
      </div>

      <div className="space-y-2">
        {libraries.map((library) => (
          <button
            key={library.id}
            onClick={() => setSelectedLibraryId(library.id)}
            className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
              selectedLibrary.id === library.id
                ? 'bg-blue-600 text-white shadow-glow'
                : 'bg-[rgba(var(--surface-2),0.58)] text-[rgb(var(--text))] hover:bg-[rgba(var(--surface-2),0.86)]'
            }`}
          >
            <LibraryBadge library={library} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{library.title}</p>
              <p
                className={`text-xs ${
                  selectedLibrary.id === library.id ? 'text-blue-100' : 'text-[rgb(var(--muted))]'
                }`}
              >
                {library.resources.length} resources
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-5 border-t border-[rgba(var(--line),0.62)] pt-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold">Saved chats</h3>
          <button className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white" aria-label="New saved chat">
            <Plus size={17} />
          </button>
        </div>
        <div className="space-y-2">
          {selectedLibrary.chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
                activeChatId === chat.id
                  ? 'border border-blue-400/60 bg-blue-600/12'
                  : 'bg-[rgba(var(--surface-2),0.5)]'
              }`}
            >
              <MessageSquare size={18} className="shrink-0 text-blue-300" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{chat.title}</p>
                <p className="text-xs text-[rgb(var(--muted))]">{chat.messages} messages</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

function AiContextPanel({ selectedLibrary, activeChat, openReader, setChatDraft, className = '' }) {
  const revisionSessions = [
    {
      title: `${selectedLibrary.units[0]?.title ?? 'Active Unit'} revision`,
      meta: 'Explanation, quiz, flashcards',
      progress: selectedLibrary.progress,
    },
    {
      title: 'Past paper practice',
      meta: 'Timed questions from saved papers',
      progress: 35,
    },
  ];

  return (
    <aside className={`space-y-4 ${className}`}>
      <section className="glass-panel rounded-[1.5rem] p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-300">
            <MessageSquare size={19} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-blue-300">Current chat</p>
            <h3 className="truncate text-lg font-semibold">{activeChat?.title ?? 'New study chat'}</h3>
            <p className="mt-1 text-sm leading-5 text-[rgb(var(--muted))]">
              Saved inside {selectedLibrary.title}. Pin strong explanations as notes after the
              session.
            </p>
          </div>
        </div>
      </section>

      <section className="glass-panel rounded-[1.5rem] p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Resources in scope</h2>
          <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
            {selectedLibrary.resources.length}
          </span>
        </div>
        <div className="space-y-2">
          {selectedLibrary.resources.slice(0, 4).map((resource) => (
            <button
              key={resource.id}
              onClick={() => openReader(resource.id, selectedLibrary.id)}
              className="flex w-full items-center gap-3 rounded-2xl bg-[rgba(var(--surface-2),0.62)] p-3 text-left"
            >
              <FileBadge type={resource.type} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{resource.name}</p>
                <p className="text-xs text-[rgb(var(--muted))]">{resource.status}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-[1.5rem] p-4">
        <h2 className="text-lg font-semibold">Revision sessions</h2>
        <div className="mt-3 space-y-3">
          {revisionSessions.map((session) => (
            <button
              key={session.title}
              onClick={() => setChatDraft(`Start ${session.title}`)}
              className="w-full rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.5)] p-3 text-left"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{session.title}</p>
                  <p className="mt-1 truncate text-xs text-[rgb(var(--muted))]">{session.meta}</p>
                </div>
                <span className="text-sm font-semibold text-blue-300">{session.progress}%</span>
              </div>
              <ProgressBar value={session.progress} className="mt-3" />
            </button>
          ))}
        </div>
      </section>

      <section className="glass-panel rounded-[1.5rem] p-4">
        <h2 className="text-lg font-semibold">AI tools</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            [Lightbulb, 'Explain'],
            [ListChecks, 'Practice'],
            [BookOpen, 'Flashcards'],
            [CalendarDays, 'Plan'],
          ].map(([Icon, label]) => (
            <button
              key={label}
              onClick={() => setChatDraft(label)}
              className="rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.55)] p-3 text-left transition hover:border-blue-400/60"
            >
              <Icon size={19} className="text-blue-300" />
              <p className="mt-2 text-sm font-semibold">{label}</p>
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
}

function PlannerPage({ libraries, checkedPlan, setCheckedPlan, openAiForLibrary }) {
  const completed = weeklyPlan.filter((_, index) => checkedPlan[index]).length;

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <section className="glass-panel rounded-[1.75rem] p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-300">This week</p>
            <h2 className="mt-1 text-3xl font-semibold">Revision Plan</h2>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-glow">
            <Sparkles size={18} />
            Generate Plan
          </button>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[1.5rem] border border-blue-400/25 bg-blue-600/10 p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-glow">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="font-semibold text-blue-100">AI Plan Builder</p>
                <p className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">
                  Skulmate can build a week from your library resources, weak topics, highlights,
                  and exam date. You approve and edit before it becomes your plan.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <PlanField label="Preparing for" value="CAT / Exam" />
              <PlanField label="Time per day" value="45 minutes" />
              <PlanField label="Due date" value="Mar 28" />
              <PlanField label="Focus mode" value="Weak topics + past papers" />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {['Use highlights', 'Include past papers', 'Make flashcards', 'Track confidence'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-blue-300/25 bg-blue-300/10 px-3 py-1.5 text-xs font-semibold text-blue-100"
                  >
                    {chip}
                  </span>
                ),
              )}
            </div>

            <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-glow sm:w-auto">
              <Sparkles size={18} />
              Generate editable plan
            </button>
          </div>

          <div className="rounded-[1.5rem] border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.48)] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                <ListChecks size={20} />
              </div>
              <div>
                <p className="font-semibold">Manual Study Block</p>
                <p className="mt-1 text-sm leading-6 text-[rgb(var(--muted))]">
                  Add a task yourself when you already know the resource, topic, and time.
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <PlanField label="Library" value="Business Law" />
              <PlanField label="Task" value="Read highlight + answer 10 questions" />
              <PlanField label="Duration" value="30 minutes" />
            </div>

            <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-400/10 px-5 py-3 font-semibold text-emerald-200">
              <Plus size={18} />
              Add manual task
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {weeklyPlan.map((task, index) => {
            const library = libraries.find((item) => item.id === task.libraryId) ?? libraries[0];
            return (
              <div
                key={`${task.day}-${task.title}`}
                className="flex items-center gap-3 rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.52)] p-3 sm:p-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600/15 text-sm font-semibold text-blue-300">
                  {task.day}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{task.title}</p>
                  <p className="truncate text-sm text-[rgb(var(--muted))]">{task.topic}</p>
                </div>
                <div className="hidden items-center gap-2 text-sm text-[rgb(var(--muted))] sm:flex">
                  <Clock3 size={16} />
                  {task.duration}
                </div>
                <button
                  onClick={() =>
                    setCheckedPlan((current) => ({ ...current, [index]: !current[index] }))
                  }
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
                    checkedPlan[index]
                      ? 'border-emerald-400 bg-emerald-500 text-white'
                      : 'border-[rgba(var(--line),0.8)]'
                  }`}
                  aria-label={checkedPlan[index] ? 'Mark task incomplete' : 'Mark task complete'}
                >
                  {checkedPlan[index] && <Check size={18} />}
                </button>
                <button
                  onClick={() => openAiForLibrary(library.id)}
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white md:flex"
                  aria-label={`Open AI for ${library.title}`}
                >
                  <Bot size={18} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <aside className="space-y-5">
        <section className="glass-panel rounded-[1.75rem] p-5">
          <ProgressDial
            progress={Math.round((completed / weeklyPlan.length) * 100)}
            label="Weekly Completion"
          />
        </section>
        <section className="glass-panel rounded-[1.75rem] p-5">
          <p className="text-sm font-semibold text-blue-300">Today</p>
          <h2 className="mt-1 text-xl font-semibold">Guided Revision</h2>
          <div className="mt-4 rounded-2xl bg-[rgba(var(--surface-2),0.62)] p-4">
            <p className="font-semibold">Business Law - Unit 2</p>
            <p className="mt-1 text-sm text-[rgb(var(--muted))]">
              Read highlights, ask AI, answer questions, review flashcards.
            </p>
            <div className="mt-4 space-y-2">
              {['Read saved highlights', 'AI explanation', '10 practice questions', '5 flashcards'].map(
                (step, index) => (
                  <div key={step} className="flex items-center gap-3 text-sm">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600/15 text-xs font-semibold text-blue-300">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ),
              )}
            </div>
            <button
              onClick={() => openAiForLibrary('business-law')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-glow"
            >
              <Play size={17} fill="currentColor" />
              Start Revision
            </button>
          </div>
        </section>
        <section className="glass-panel rounded-[1.75rem] p-5">
          <h2 className="text-xl font-semibold">Revision Rules</h2>
          <div className="mt-4 space-y-3">
            {['Prioritize exam units', 'Mix notes and questions', 'Revisit weak topics'].map((rule) => (
              <div key={rule} className="flex items-center gap-3 rounded-2xl bg-[rgba(var(--surface-2),0.62)] p-3">
                <Target size={18} className="text-blue-300" />
                <span className="text-sm font-semibold">{rule}</span>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}

function PdfReaderPage({ library, resource, onBack, openAiForLibrary }) {
  const savedHighlights = [
    {
      title: 'Consideration definition',
      page: 4,
      text: 'Consideration is the value exchanged by the parties.',
      status: 'Flashcard ready',
    },
    {
      title: 'Contract elements',
      page: 4,
      text: 'Offer, acceptance, consideration, intention, capacity, and legality.',
      status: 'Added to plan',
    },
  ];
  const bookmarks = ['Page 4 - Contract Formation', 'Page 8 - Consideration Exceptions'];

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
      <section className="glass-panel min-h-[78vh] overflow-hidden rounded-[1.75rem]">
        <div className="flex items-center justify-between gap-3 border-b border-[rgba(var(--line),0.62)] p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={onBack}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(var(--line),0.75)]"
              aria-label="Back to library"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="min-w-0">
              <p className="truncate font-semibold">{resource.name}</p>
              <p className="text-sm text-[rgb(var(--muted))]">{library.title}</p>
            </div>
          </div>
          <button
            onClick={() => openAiForLibrary(library.id)}
            className="hidden items-center gap-2 rounded-2xl bg-blue-600 px-4 py-2.5 font-semibold text-white sm:inline-flex"
          >
            <Bot size={18} />
            Ask AI
          </button>
        </div>

        <div className="grid gap-0 lg:grid-cols-[72px_1fr]">
          <div className="flex gap-2 overflow-x-auto border-b border-[rgba(var(--line),0.62)] p-3 lg:flex-col lg:border-b-0 lg:border-r">
            {[
              [Highlighter, 'Highlight'],
              [PenLine, 'Note'],
              [MessageSquare, 'Discuss'],
              [Sparkles, 'Summary'],
            ].map(([Icon, label]) => (
              <button
                key={label}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[rgba(var(--line),0.72)] bg-[rgba(var(--surface-2),0.55)] text-[rgb(var(--muted))] transition hover:border-blue-400 hover:text-[rgb(var(--text))]"
                aria-label={label}
                title={label}
              >
                <Icon size={19} />
              </button>
            ))}
          </div>

          <div className="bg-[rgba(var(--surface-2),0.36)] p-3 sm:p-5">
            <article className="mx-auto min-h-[66vh] max-w-3xl rounded-2xl bg-white p-5 text-slate-950 shadow-soft sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <p className="text-sm font-semibold text-blue-700">Business Law Notes</p>
                  <h2 className="mt-1 text-2xl font-semibold">Unit 2 - Contract Formation</h2>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  Page 4
                </span>
              </div>
              <p className="leading-8 text-slate-700">
                A contract is an agreement between two or more parties that is legally binding.
                The core elements include offer, acceptance, consideration, intention to create
                legal relations, capacity, and legality of object.
              </p>
              <p className="mt-5 leading-8 text-slate-700">
                <span className="rounded bg-yellow-200 px-1">
                  Consideration is the value exchanged by the parties.
                </span>{' '}
                It must be sufficient but does not need to be adequate. Past consideration is
                generally not valid unless it falls within recognized exceptions.
              </p>
              <div className="mt-7 rounded-2xl border-l-4 border-blue-600 bg-blue-50 p-4">
                <p className="text-sm font-semibold text-blue-800">Skulmate note</p>
                <p className="mt-2 text-sm leading-6 text-blue-950">
                  Connect this section to CAT 1 practice questions on offer, acceptance, and
                  consideration.
                </p>
              </div>
              <h3 className="mt-7 text-lg font-semibold">Key points</h3>
              <ul className="mt-3 space-y-2 text-slate-700">
                <li>Offer and acceptance must be clear.</li>
                <li>Consideration must move from the promisee.</li>
                <li>Capacity affects whether a party can enter a contract.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <aside className="space-y-5">
        <section className="glass-panel rounded-[1.75rem] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-blue-300">Study memory</p>
              <h2 className="text-xl font-semibold">Highlights</h2>
            </div>
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              AI aware
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {savedHighlights.map((highlight) => (
              <div
                key={highlight.title}
                className="rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.55)] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{highlight.title}</p>
                    <p className="mt-1 text-xs text-[rgb(var(--muted))]">Page {highlight.page}</p>
                  </div>
                  <span className="rounded-full bg-blue-600/15 px-2.5 py-1 text-xs font-semibold text-blue-300">
                    {highlight.status}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[rgb(var(--muted))]">
                  {highlight.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-[1.75rem] p-5">
          <h2 className="text-xl font-semibold">Bookmarks</h2>
          <div className="mt-4 space-y-2">
            {bookmarks.map((bookmark) => (
              <button
                key={bookmark}
                className="flex w-full items-center justify-between rounded-2xl bg-[rgba(var(--surface-2),0.62)] px-4 py-3 text-left text-sm font-semibold"
              >
                {bookmark}
                <ChevronRight size={16} className="text-[rgb(var(--muted))]" />
              </button>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-[1.75rem] p-5">
          <h2 className="text-xl font-semibold">Notes</h2>
          <div className="mt-4 space-y-3">
            {[
              ['CAT focus', 'Memorize the contract elements before attempting past paper questions.'],
              ['Weak point', 'Review past consideration exceptions with examples.'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl bg-[rgba(var(--surface-2),0.62)] p-4">
                <p className="font-semibold">{title}</p>
                <p className="mt-2 text-sm leading-6 text-[rgb(var(--muted))]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-[1.75rem] p-5">
          <h2 className="text-xl font-semibold">AI Actions</h2>
          <div className="mt-4 space-y-3">
            {[
              'Explain highlighted text',
              'Turn highlight into flashcard',
              'Generate practice questions',
              'Add weak topic to revision plan',
            ].map((action) => (
              <button
                key={action}
                onClick={() => openAiForLibrary(library.id)}
                className="flex w-full items-center justify-between rounded-2xl bg-[rgba(var(--surface-2),0.62)] px-4 py-3 text-left font-semibold"
              >
                {action}
                <ChevronRight size={16} className="text-[rgb(var(--muted))]" />
              </button>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
}

function ProfilePage({ theme, setTheme, setSignedIn }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <section className="glass-panel rounded-[1.75rem] p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="brand-ring h-24 w-24 overflow-hidden rounded-[1.7rem] bg-black">
            <img src={logoMark} alt="" className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-300">Nairobi Technical College</p>
            <h2 className="mt-1 text-3xl font-semibold">Charles Otieno</h2>
            <p className="mt-2 text-[rgb(var(--muted))]">Business Studies - Year 2</p>
          </div>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            ['Resources', '64'],
            ['Questions solved', '156'],
            ['Study streak', '7 days'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.52)] p-4">
              <p className="text-2xl font-semibold">{value}</p>
              <p className="mt-1 text-sm text-[rgb(var(--muted))]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <aside className="space-y-5">
        <section className="glass-panel rounded-[1.75rem] p-5">
          <h2 className="text-xl font-semibold">Preferences</h2>
          <div className="mt-4 space-y-3">
            <ThemeButton theme={theme} setTheme={setTheme} full />
            <button
              onClick={() => setSignedIn(false)}
              className="w-full rounded-2xl border border-[rgba(var(--line),0.75)] px-4 py-3 font-semibold text-[rgb(var(--muted))]"
            >
              Sign out
            </button>
          </div>
        </section>
      </aside>
    </div>
  );
}

function PlanPreview({ checkedPlan, setCheckedPlan, setActiveView }) {
  return (
    <section className="glass-panel rounded-[1.75rem] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Today&apos;s Plan</h2>
        <button
          onClick={() => setActiveView('planner')}
          className="text-sm font-semibold text-blue-300"
        >
          View full plan
        </button>
      </div>
      <div className="space-y-3">
        {weeklyPlan.slice(0, 3).map((task, index) => (
          <div key={`${task.day}-${task.title}`} className="flex items-center gap-3 rounded-2xl bg-[rgba(var(--surface-2),0.62)] p-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-300">
              <BookOpen size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{task.title}</p>
              <p className="truncate text-sm text-[rgb(var(--muted))]">{task.duration}</p>
            </div>
            <button
              onClick={() => setCheckedPlan((current) => ({ ...current, [index]: !current[index] }))}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                checkedPlan[index]
                  ? 'border-emerald-400 bg-emerald-500 text-white'
                  : 'border-[rgba(var(--line),0.8)]'
              }`}
              aria-label={checkedPlan[index] ? 'Mark incomplete' : 'Mark complete'}
            >
              {checkedPlan[index] && <Check size={17} />}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuickActions({ selectedLibrary, openReader, openAiForLibrary, setActiveView }) {
  const actions = [
    { label: 'Upload PDF', icon: Upload, action: () => setActiveView('libraries') },
    { label: 'Ask AI', icon: Bot, action: () => openAiForLibrary(selectedLibrary.id) },
    { label: 'Read PDF', icon: FileText, action: () => openReader(selectedLibrary.resources[0].id, selectedLibrary.id) },
    { label: 'Study Plan', icon: CalendarDays, action: () => setActiveView('planner') },
  ];

  return (
    <section className="glass-panel rounded-[1.75rem] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
        {actions.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={item.action}
              className="rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.55)] p-4 text-left transition hover:border-blue-400/60"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-300">
                <Icon size={21} />
              </div>
              <p className="mt-3 text-sm font-semibold">{item.label}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function LibraryCard({ library, active, onOpen, onAi }) {
  return (
    <article className={`glass-panel rounded-[1.75rem] p-5 ${active ? 'ring-1 ring-blue-400/60' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <LibraryBadge library={library} large />
        <span className="rounded-full bg-[rgba(var(--surface-2),0.72)] px-3 py-1 text-xs font-semibold text-[rgb(var(--muted))]">
          {library.code}
        </span>
      </div>
      <h3 className="mt-5 text-2xl font-semibold">{library.title}</h3>
      <p className="mt-1 text-sm text-[rgb(var(--muted))]">{library.faculty}</p>
      <ProgressBar value={library.progress} className="mt-5" />
      <div className="mt-3 flex items-center justify-between text-sm">
        <span className="text-[rgb(var(--muted))]">{library.resources.length} resources</span>
        <span className="font-semibold text-blue-300">{library.progress}%</span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          onClick={onOpen}
          className="rounded-2xl border border-[rgba(var(--line),0.75)] px-4 py-3 font-semibold"
        >
          Open
        </button>
        <button
          onClick={onAi}
          className="rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-glow"
        >
          AI Learn
        </button>
      </div>
    </article>
  );
}

function ResourceRow({ resource, library, onOpen, onAi }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.52)] p-3">
      <FileBadge type={resource.type} />
      <button onClick={onOpen} className="min-w-0 flex-1 text-left">
        <p className="truncate font-semibold">{resource.name}</p>
        <p className="truncate text-sm text-[rgb(var(--muted))]">
          {library.title} - {resource.unit} - {resource.updated}
        </p>
      </button>
      <button
        onClick={onOpen}
        className="hidden rounded-xl border border-[rgba(var(--line),0.72)] px-3 py-2 text-sm font-semibold sm:block"
      >
        Read
      </button>
      <button
        onClick={onAi}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white"
        aria-label={`Ask AI about ${resource.name}`}
      >
        <Bot size={18} />
      </button>
    </div>
  );
}

function LibraryRail({ libraries, selectedLibrary, setSelectedLibraryId, className = '' }) {
  return (
    <aside className={`glass-panel rounded-[1.75rem] p-4 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Libraries</h2>
        <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(var(--line),0.72)]" aria-label="Collapse libraries">
          <PanelLeftClose size={17} />
        </button>
      </div>
      <div className="space-y-3">
        {libraries.map((library) => (
          <button
            key={library.id}
            onClick={() => setSelectedLibraryId(library.id)}
            className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${
              selectedLibrary.id === library.id
                ? 'bg-blue-600 text-white shadow-glow'
                : 'bg-[rgba(var(--surface-2),0.58)] text-[rgb(var(--text))] hover:bg-[rgba(var(--surface-2),0.86)]'
            }`}
          >
            <LibraryBadge library={library} invert={selectedLibrary.id === library.id} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{library.title}</p>
              <p className={`text-xs ${selectedLibrary.id === library.id ? 'text-blue-100' : 'text-[rgb(var(--muted))]'}`}>
                {library.resources.length} resources
              </p>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}

function ChatBubble({ message }) {
  const assistant = message.role === 'assistant';
  return (
    <div className={`flex gap-3 ${assistant ? 'justify-start' : 'justify-end'}`}>
      {assistant && (
        <div className="brand-ring mt-1 h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-black">
          <img src={logoMark} alt="" className="h-full w-full object-cover" />
        </div>
      )}
      <div
        className={`max-w-[82%] rounded-3xl px-4 py-3 text-sm leading-6 sm:max-w-[70%] ${
          assistant
            ? 'border border-[rgba(var(--line),0.62)] bg-[rgba(var(--surface-2),0.72)]'
            : 'bg-blue-600 text-white shadow-glow'
        }`}
      >
        {message.text}
      </div>
    </div>
  );
}

function ProgressDial({ progress, label, compact = false }) {
  const degrees = progress * 3.6;
  return (
    <div className={`flex ${compact ? 'items-center gap-5' : 'flex-col items-center justify-center'} rounded-[1.5rem] border border-[rgba(var(--line),0.58)] bg-[rgba(var(--surface-2),0.44)] p-5`}>
      <div
        className={`${compact ? 'h-24 w-24' : 'h-40 w-40'} grid shrink-0 place-items-center rounded-full`}
        style={{
          background: `conic-gradient(rgb(var(--brand)) ${degrees}deg, rgba(var(--line),0.72) 0deg)`,
        }}
      >
        <div className={`${compact ? 'h-18 w-18 text-2xl' : 'h-28 w-28 text-4xl'} grid place-items-center rounded-full bg-[rgb(var(--surface))] font-semibold`}>
          {progress}%
        </div>
      </div>
      <div className={compact ? 'min-w-0' : 'mt-4 text-center'}>
        <p className="font-semibold">{label}</p>
        <p className="mt-1 text-sm text-[rgb(var(--muted))]">Updated from revision activity</p>
      </div>
    </div>
  );
}

function MetricPill({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl bg-white/12 p-3">
      <div className="flex items-center gap-2">
        <Icon size={17} />
        <span className="text-xl font-semibold">{value}</span>
      </div>
      <p className="mt-1 text-xs text-white/72">{label}</p>
    </div>
  );
}

function PlanField({ label, value }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[rgb(var(--muted))]">
        {label}
      </span>
      <input
        className="mt-2 w-full rounded-2xl border border-[rgba(var(--line),0.72)] bg-[rgba(var(--surface),0.5)] px-4 py-3 text-sm font-semibold text-[rgb(var(--text))] outline-none transition focus:border-blue-400"
        defaultValue={value}
      />
    </label>
  );
}

function ProgressBar({ value, className = '' }) {
  return (
    <div className={`h-2 rounded-full bg-[rgba(var(--line),0.72)] ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function LibraryBadge({ library, large = false, invert = false }) {
  return (
    <div
      className={`${large ? 'h-14 w-14 rounded-2xl' : 'h-11 w-11 rounded-xl'} flex shrink-0 items-center justify-center bg-gradient-to-br ${library.color} text-white shadow-glow`}
    >
      <FolderOpen size={large ? 25 : 20} />
    </div>
  );
}

function FileBadge({ type }) {
  const colorMap = {
    PDF: 'bg-red-500/15 text-red-300',
    Image: 'bg-purple-500/15 text-purple-300',
    DOCX: 'bg-blue-500/15 text-blue-300',
  };
  return (
    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colorMap[type] ?? 'bg-slate-500/15 text-slate-300'}`}>
      <FileText size={20} />
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[rgb(var(--muted))]">{label}</label>
      <input
        className="mt-2 w-full rounded-2xl border border-[rgba(var(--line),0.75)] bg-[rgba(var(--surface-2),0.72)] px-4 py-3 text-[rgb(var(--text))] outline-none focus:border-blue-400"
        defaultValue={value}
      />
    </div>
  );
}

function ThemeButton({ theme, setTheme, full = false, compactOnly = false }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const Icon = theme === 'dark' ? SunMedium : Moon;
  const label = theme === 'dark' ? 'Light theme' : 'Dark theme';

  return (
    <button
      onClick={() => setTheme(nextTheme)}
      className={`items-center justify-center gap-2 rounded-2xl border border-[rgba(var(--line),0.72)] bg-[rgba(var(--surface),0.62)] font-semibold transition hover:border-blue-400/70 ${
        full
          ? 'flex w-full px-4 py-3 text-sm'
          : compactOnly
            ? 'hidden h-11 w-11 md:flex'
            : 'flex h-11 w-11'
      }`}
      aria-label={label}
      title={label}
    >
      <Icon size={18} />
      {full && <span>{label}</span>}
    </button>
  );
}

function LogoLockup({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`${compact ? 'h-11 w-11' : 'h-14 w-14'} brand-ring overflow-hidden rounded-2xl bg-black`}>
        <img src={logoMark} alt="" className="h-full w-full object-cover" />
      </div>
      <div>
        <p className={`${compact ? 'text-xl' : 'text-2xl'} font-semibold text-[rgb(var(--text))]`}>
          Skulmate
        </p>
        {!compact && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Learn smarter</p>}
      </div>
    </div>
  );
}

function MobileNav({ activeView, setActiveView }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[rgba(var(--line),0.62)] bg-[rgba(var(--bg),0.86)] px-2 pb-3 pt-2 backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-5 items-end gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            activeView === item.id ||
            (item.id === 'libraries' && ['library-detail', 'reader'].includes(activeView));
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 text-[11px] font-semibold transition ${
                active ? 'text-blue-300' : 'text-[rgb(var(--muted))]'
              }`}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-xl ${
                  active ? 'bg-blue-600 text-white shadow-glow' : ''
                }`}
              >
                <Icon size={18} />
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default App;
