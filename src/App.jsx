import React, { useState, useEffect, useRef, useMemo } from 'react';

// --- Icons ---
const IconPlay = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16"/></svg>;
const IconMenu = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;
const IconUpload = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>;
const IconLayers = ({ size = 16 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>;
const IconPlus = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const IconEdit = ({ size = 14 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
const IconTrash = ({ size = 14 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>;
const IconGrip = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>;
const IconChevronLeft = ({ size = 16 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>;
const IconChevronRight = ({ size = 16 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>;
const IconMaximize = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>;
const IconList = ({ size = 16, className }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>;
const IconUser = ({ size = 10 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconAlert = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>;
const IconX = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const IconSearch = ({ size = 16, className }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;

// --- Config ---
const BREAKS = [
  { name: 'Lunch', start: 11.5, end: 12.8333 },
  { name: 'Break 1', start: 15.0, end: 15.1667 },
  { name: 'Break 2', start: 17.5, end: 17.8333 },
];

const PIXELS_PER_HOUR = 120;
const START_HOUR_DISPLAY = 7;
const END_HOUR_DISPLAY = 22;

const TaskModal = ({ isOpen, onClose, dbData, onSave, initialData, lines }) => {
  const [selectedLineId, setSelectedLineId] = useState(lines.length > 0 ? lines[0].id : "");
  const [searchPNO, setSearchPNO] = useState("");
  const [selectedModel, setSelectedModel] = useState(null);
  const [qty, setQty] = useState(1);
  const [operators, setOperators] = useState(1);

  useEffect(() => {
    if (initialData) {
      setQty(initialData.qty);
      setOperators(initialData.op);
      setSearchPNO(initialData.pno);
      setSelectedLineId(initialData.lineId || (lines.length > 0 ? lines[0].id : ""));
      setSelectedModel({ pno: initialData.pno, pname: initialData.name, mhr: (initialData.duration * initialData.op) / initialData.qty });
    } else if (lines.length > 0) {
      setSelectedLineId(lines[0].id);
    }
  }, [initialData, lines]);

  const availableModels = useMemo(() => {
    if (!selectedLineId || !dbData[selectedLineId]) return [];
    if (!searchPNO) return dbData[selectedLineId].slice(0, 20);
    return dbData[selectedLineId].filter(m => m.pno.toLowerCase().includes(searchPNO.toLowerCase())).slice(0, 20);
  }, [selectedLineId, searchPNO, dbData]);

  const calculatedDuration = useMemo(() => {
    if (!selectedModel) return 0;
    return (selectedModel.mhr * parseInt(qty || 0)) / parseInt(operators || 1);
  }, [selectedModel, qty, operators]);

  const handleSubmit = () => {
    if (!selectedModel) return;
    onSave({ lineId: selectedLineId, pno: selectedModel.pno, name: selectedModel.pname, qty: parseInt(qty), op: parseInt(operators), duration: calculatedDuration });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={e => e.stopPropagation()}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="font-bold text-slate-700">{initialData ? "Edit Task" : "Add Task"}</h3>
          <button onClick={onClose}><IconX className="text-slate-400 hover:text-slate-600" /></button>
        </div>
        <div className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Line</label>
            {lines.length === 0 ? <p className="text-xs text-red-400">Import CSV first.</p> :
              <select className="w-full p-2 border border-slate-300 rounded text-sm" value={selectedLineId} onChange={e => { setSelectedLineId(e.target.value); setSelectedModel(null); setSearchPNO(""); }}>
                {lines.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>}
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Model PNO</label>
            {!initialData ? (
              <>
                <div className="relative">
                  <IconSearch className="absolute left-3 top-2.5 text-slate-400" size={16} />
                  <input type="text" placeholder={selectedLineId ? "Search..." : "Select Line"} className="w-full pl-9 p-2 border border-slate-300 rounded text-sm" value={searchPNO} onChange={e => setSearchPNO(e.target.value)} disabled={!selectedLineId} />
                </div>
                {selectedLineId && (
                  <div className="mt-1 border border-slate-200 rounded max-h-32 overflow-y-auto custom-scrollbar bg-slate-50">
                    {availableModels.length === 0 ? <div className="p-2 text-xs text-slate-400">Not found</div> : availableModels.map((m, i) => (
                      <div key={i} className="p-2 text-sm cursor-pointer hover:bg-indigo-50 flex justify-between" onClick={() => { setSelectedModel(m); setSearchPNO(m.pno); }}>
                        <span className="font-mono">{m.pno}</span><span className="text-xs text-slate-500 truncate w-32">{m.pname}</span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : <div className="p-2 bg-slate-100 rounded text-slate-600 font-mono text-sm border border-slate-200">{initialData.pno}</div>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Qty</label><input type="number" min="1" className="w-full p-2 border border-slate-300 rounded text-center font-bold" value={qty} onChange={(e) => setQty(e.target.value)} /></div>
            <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Op</label><input type="number" min="1" className="w-full p-2 border border-slate-300 rounded text-center font-bold" value={operators} onChange={(e) => setOperators(e.target.value)} /></div>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded p-2 text-center"><div className="text-xs text-emerald-600">Calculated Time</div><div className="text-xl font-bold text-emerald-700">{calculatedDuration.toFixed(2)} hr</div></div>
        </div>
        <div className="p-4 bg-slate-50 border-t flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm text-slate-500 hover:bg-slate-200 rounded">Cancel</button>
          <button onClick={handleSubmit} disabled={!selectedModel || calculatedDuration <= 0} className="px-4 py-2 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50">Save</button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // --- State ---
  const [lines, setLines] = useState(() => {
    try {
      const saved = localStorage.getItem('production_lines_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('production_tasks_v1');
      return saved ? JSON.parse(saved) : [];
    } catch (e) { return []; }
  });

  const [dbData, setDbData] = useState(() => {
    try {
      const saved = localStorage.getItem('production_db_v1');
      return saved ? JSON.parse(saved) : {};
    } catch (e) { return {}; }
  });

  // UI States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [currentTimeFloat, setCurrentTimeFloat] = useState(null);
  const [showLineManager, setShowLineManager] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Interaction
  const [highlightedTaskId, setHighlightedTaskId] = useState(null);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ show: false, message: '', detail: '', onConfirm: null });

  // Drag & Drop State
  const [draggedTaskId, setDraggedTaskId] = useState(null); // ใช้ ID แทน Object เพื่อความเสถียร

  const taskListRef = useRef(null);
  const taskRefs = useRef({});
  const dragItem = useRef();
  const dragOverItem = useRef();

  // --- Effects ---
  useEffect(() => { localStorage.setItem('production_db_v1', JSON.stringify(dbData)); }, [dbData]);
  useEffect(() => { localStorage.setItem('production_lines_v1', JSON.stringify(lines)); }, [lines]);
  useEffect(() => { localStorage.setItem('production_tasks_v1', JSON.stringify(tasks)); }, [tasks]);

  useEffect(() => {
    const updateTime = () => setCurrentTimeFloat(new Date().getHours() + new Date().getMinutes() / 60);
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) { setIsSidebarOpen(true); }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (selectedTaskId && taskRefs.current[selectedTaskId]) {
      taskRefs.current[selectedTaskId].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [selectedTaskId]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedTaskId) {
        setTasks(prev => prev.filter(t => t.id !== selectedTaskId));
        setSelectedTaskId(null); setHighlightedTaskId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTaskId]);

  // --- Helpers ---
  const timeStringToFloat = (str) => {
    if (!str) return 8.0;
    const [h, m] = str.split(':').map(Number);
    return h + (m / 60);
  };

  const floatToTimeString = (float) => {
    let h = Math.floor(float);
    let m = Math.round((float - h) * 60);
    if (m >= 60) { h += 1; m -= 60; }
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  const getRandomColor = () => {
    const colors = ['bg-blue-500', 'bg-indigo-500', 'bg-emerald-500', 'bg-purple-500', 'bg-rose-500', 'bg-amber-500', 'bg-cyan-500', 'bg-teal-500'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // --- Logic ---
  const calculateSchedule = () => {
    let scheduleData = [];
    let lineEndTimes = {};
    lines.forEach(line => {
      const lineTasks = tasks.filter(t => t.lineId === line.id);
      let currentTime = timeStringToFloat(line.startTime);
      let startBreak = BREAKS.find(b => currentTime >= b.start && currentTime < b.end);
      if (startBreak) currentTime = startBreak.end;

      lineTasks.forEach((task, index) => {
        let remainingDuration = parseFloat(task.duration);
        let segments = [];
        let iterations = 0;
        let taskStartTime = currentTime;
        while (remainingDuration > 0.0001 && iterations < 50) {
          iterations++;
          let nextBreak = BREAKS.filter(b => b.start > currentTime + 0.0001).sort((a, b) => a.start - b.start)[0];
          let timeToBreak = nextBreak ? nextBreak.start - currentTime : Infinity;
          let segmentDuration = Math.min(remainingDuration, timeToBreak);
          if (segmentDuration < 0.001 && timeToBreak < 0.001 && nextBreak) { currentTime = nextBreak.end; continue; }
          segments.push({ start: currentTime, end: currentTime + segmentDuration, width: segmentDuration });
          currentTime += segmentDuration;
          remainingDuration -= segmentDuration;
          if (remainingDuration > 0.0001 && nextBreak && Math.abs(currentTime - nextBreak.start) < 0.001) currentTime = nextBreak.end;
        }
        scheduleData.push({ ...task, segments, calculatedStart: taskStartTime, finalEnd: currentTime, sequence: index + 1 });
      });
      lineEndTimes[line.id] = currentTime;
    });
    return { scheduleData, lineEndTimes };
  };

  const { scheduleData, lineEndTimes } = calculateSchedule();

  const handleFileUpload = (event) => {
    const files = event.target.files;
    if (!files) return;
    const newLines = [];
    const newDbData = { ...dbData };
    let pendingFiles = files.length;
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const rows = e.target.result.split('\n').map(row => row.trim()).filter(row => row);
        const data = [];
        const startIndex = rows[0].toUpperCase().includes('PNO') ? 1 : 0;
        for (let i = startIndex; i < rows.length; i++) {
          let cols = rows[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
          if (cols.length >= 3) {
            const pno = cols[0].replace(/"/g, '').trim();
            const pname = cols[1].replace(/"/g, '').trim();
            const mhr = parseFloat(cols[2].replace(/"/g, '').trim());
            if (pno && !isNaN(mhr)) data.push({ pno, pname, mhr });
          }
        }
        const fileName = file.name.replace(/\.[^/.]+$/, "");
        newDbData[fileName] = data;
        if (!lines.find(l => l.id === fileName) && !newLines.find(nl => nl.id === fileName)) {
          newLines.push({ id: fileName, name: fileName, startTime: '08:00' });
        }
        pendingFiles--;
        if (pendingFiles === 0) {
          setDbData(newDbData);
          setLines(prev => [...prev, ...newLines]);
        }
      };
      reader.readAsText(file);
    });
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) setTasks(tasks.map(t => t.id === editingTask.id ? { ...t, ...taskData } : t));
    else setTasks([...tasks, { ...taskData, id: Date.now().toString(), color: getRandomColor() }]);
    setIsModalOpen(false); setEditingTask(null);
  };

  const handleUpdateLine = (id, field, value) => setLines(lines.map(l => l.id === id ? { ...l, [field]: value } : l));
  const handleEditClick = (task) => { setEditingTask(task); setIsModalOpen(true); };
  const handleAddNewClick = () => { setEditingTask(null); setIsModalOpen(true); };
  const handleDeleteTaskButton = (id, info = '') => {
    setConfirmModal({
      show: true, message: 'Confirm Delete?', detail: info, onConfirm: () => {
        setTasks(tasks.filter(t => t.id !== id));
        setConfirmModal({ show: false, message: '', detail: '', onConfirm: null });
      }
    });
  };

  const handleGraphClick = (e, task) => {
    e.stopPropagation(); setSelectedTaskId(task.id); setHighlightedTaskId(task.id);
  };
  const handleGraphHover = (taskId) => { if (!draggedTaskId) setHighlightedTaskId(taskId); };
  const handleGraphLeave = () => { if (!selectedTaskId && !draggedTaskId) setHighlightedTaskId(null); };
  const handleBackgroundClick = () => { setSelectedTaskId(null); setHighlightedTaskId(null); };

  // --- Drag & Drop Handlers (Gantt Chart) ---
  const handleGraphDragStart = (e, task) => {
    setDraggedTaskId(task.id);
    setHighlightedTaskId(task.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleGraphDragOver = (e) => {
    e.preventDefault();
  };

  const handleGraphDrop = (e, targetTask) => {
    e.preventDefault();
    if (!draggedTaskId || draggedTaskId === targetTask.id) {
        setDraggedTaskId(null);
        return;
    }

    const sourceTask = tasks.find(t => t.id === draggedTaskId);
    // ตรวจสอบว่าอยู่ใน Line เดียวกันไหม (Optional: ถ้าอยากให้ข้ามไลน์ได้ ก็ลบ 3 บรรทัดนี้ออก)
    if (sourceTask.lineId !== targetTask.lineId) {
        setDraggedTaskId(null);
        return;
    }

    const newTasks = [...tasks];
    const sourceIndex = newTasks.findIndex(t => t.id === draggedTaskId);
    const targetIndex = newTasks.findIndex(t => t.id === targetTask.id);

    const [movedTask] = newTasks.splice(sourceIndex, 1);
    newTasks.splice(targetIndex, 0, movedTask);

    setTasks(newTasks);
    setDraggedTaskId(null);
  };

  // --- Drag & Drop Handlers (List - Left Panel) ---
  const handleDragStart = (e, position) => { dragItem.current = position; };
  const handleDragEnter = (e, position) => { dragOverItem.current = position; };
  const handleDrop = (e) => {
    const copyList = [...tasks];
    const content = copyList[dragItem.current];
    copyList.splice(dragItem.current, 1);
    copyList.splice(dragOverItem.current, 0, content);
    setTasks(copyList);
  };

  const resetDatabase = () => {
    setConfirmModal({
      show: true, message: 'Reset All Data?', detail: 'This wipes everything.', onConfirm: () => {
        localStorage.removeItem('production_db_v1');
        localStorage.removeItem('production_lines_v1');
        localStorage.removeItem('production_tasks_v1');
        setDbData({});
        setLines([]);
        setTasks([]);
        setConfirmModal({ show: false });
      }
    });
  }

  // ฟังก์ชันใหม่: ล้างเฉพาะกราฟ (Tasks)
  const clearScheduleOnly = () => {
    setConfirmModal({
      show: true,
      message: 'Clear Chart Only?',
      detail: 'Tasks will be removed.',
      onConfirm: () => {
        setTasks([]);
        localStorage.removeItem('production_tasks_v1');
        setConfirmModal({ show: false, message: '', detail: '', onConfirm: null });
      }
    });
  };

  const moveTask = (index, direction) => {
    // ฟังก์ชันสำหรับ Mobile (Up/Down)
    const currentTask = scheduleData[index];
    const targetTask = scheduleData[index + direction];
    if (!targetTask) return;

    const newTasks = [...tasks];
    const realIdx1 = newTasks.findIndex(t => t.id === currentTask.id);
    const realIdx2 = newTasks.findIndex(t => t.id === targetTask.id);
    
    [newTasks[realIdx1], newTasks[realIdx2]] = [newTasks[realIdx2], newTasks[realIdx1]];
    setTasks(newTasks);
};

  return (
    <div className="min-h-screen p-2 md:p-6 font-sans flex flex-col h-screen overflow-hidden bg-slate-100 text-sm md:text-base" onClick={handleBackgroundClick}>

      {/* --- HEADER --- */}
      <div className="flex-shrink-0 mb-3 bg-white p-3 rounded-lg shadow-sm border border-slate-200 flex flex-wrap md:flex-nowrap justify-between items-center gap-4">
        <div className="flex justify-between w-full md:w-auto items-center">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2 rounded-lg"><IconPlay className="w-5 h-5 md:w-6 md:h-6" /></div>
            <div>
              <h1 className="text-lg md:text-2xl font-bold text-slate-800">Production Plan Simulation</h1>
              <p className="text-slate-500 text-[10px] md:text-xs">Powered by Thanaphon</p>
            </div>
          </div>
          <button className="md:hidden p-2 text-slate-500 border rounded" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}><IconMenu /></button>
        </div>

        <div className={`${isMobileMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-3 items-stretch md:items-center w-full md:w-auto mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-t-0`}>
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded p-1 justify-between">
            <label className="cursor-pointer text-slate-600 px-2 py-1 text-xs font-medium flex items-center gap-1 hover:text-indigo-600 transition">
              <IconUpload className="w-3 h-3 md:w-4 md:h-4" /> Import CSV
              <input type="file" multiple accept=".csv" className="hidden" onChange={handleFileUpload} />
            </label>
            {Object.keys(dbData).length > 0 && (
              <button onClick={resetDatabase} className="text-[10px] text-red-400 hover:text-red-600 px-2 border-l border-slate-200 cursor-pointer">Clear</button>
            )}
          </div>
          <button onClick={(e) => { e.stopPropagation(); setShowLineManager(!showLineManager); }} className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 px-3 py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1">
            <IconLayers className="w-3 h-3 md:w-4 md:h-4" /> Lines
          </button>
        </div>
      </div>

      {/* --- LINE MANAGER (Smooth Version) --- */}
            <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    showLineManager ? 'max-h-[500px] opacity-100 mb-4' : 'max-h-0 opacity-0 mb-0'
                }`}
            >
                <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 overflow-x-auto" onClick={e => e.stopPropagation()}>
                    <h3 className="font-bold text-sm text-slate-700 mb-3 flex items-center gap-2">
                        <IconLayers size={14}/> Line Settings
                    </h3>
                    
                    {lines.length === 0 ? (
                        <p className="text-xs text-slate-400 italic">No lines loaded.</p>
                    ) : (
                        <div className="grid gap-2 min-w-[300px]">
                            <div className="grid grid-cols-12 gap-2 text-xs font-bold text-slate-500 uppercase mb-1">
                                <div className="col-span-4">Line Name</div>
                                <div className="col-span-3">Start</div>
                                <div className="col-span-3">Est. Finish</div>
                            </div>
                            {lines.map(line => (
                                <div key={line.id} className="grid grid-cols-12 gap-2 items-center bg-slate-50 p-2 rounded border border-slate-100">
                                    <div className="col-span-4 font-medium text-xs md:text-sm text-slate-700 truncate">{line.name}</div>
                                    <div className="col-span-3">
                                        <input 
                                            type="time" 
                                            value={line.startTime} 
                                            onChange={(e) => handleUpdateLine(line.id, 'startTime', e.target.value)} 
                                            className="border border-slate-300 rounded px-1 text-xs h-6 w-full" 
                                        />
                                    </div>
                                    <div className="col-span-3 text-xs md:text-sm font-bold text-slate-500">
                                        {lineEndTimes[line.id] ? floatToTimeString(lineEndTimes[line.id]) : '-'}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-4 overflow-hidden min-h-0 relative">

        {/* --- Mobile View Toggle --- */}
        <div className="lg:hidden flex gap-2 mb-2 w-full flex-shrink-0">
          <button onClick={() => setIsSidebarOpen(true)} className={`flex-1 py-2 text-xs font-bold rounded-lg border ${isSidebarOpen ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600'}`}>Sequence List</button>
          <button onClick={() => setIsSidebarOpen(false)} className={`flex-1 py-2 text-xs font-bold rounded-lg border ${!isSidebarOpen ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600'}`}>Gantt Chart</button>
        </div>

        {/* --- LEFT PANEL: LIST --- */}
        <div className={`flex flex-col gap-3 min-h-0 panel-transition w-full lg:w-1/3 xl:w-1/4 ${isSidebarOpen ? 'flex' : 'hidden'} h-full`}>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 flex-1 flex flex-col min-h-0 overflow-hidden" onClick={e => e.stopPropagation()}>

            {/* --- ส่วนหัว (เพิ่มปุ่ม Clear) --- */}
            <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="font-bold text-sm text-slate-700">Sequence</h2>
              <div className="flex gap-2">
                <button
                  onClick={clearScheduleOnly}
                  disabled={tasks.length === 0}
                  className="text-xs bg-white text-slate-500 border border-slate-300 px-2 py-1 rounded hover:bg-red-50 hover:text-red-600 hover:border-red-200 flex items-center gap-1 shadow-sm disabled:opacity-50 transition-colors"
                  title="Clear tasks only"
                >
                  <IconTrash size={12} /> Clear
                </button>
                <button onClick={handleAddNewClick} disabled={lines.length === 0} className="text-xs bg-indigo-600 text-white px-2 py-1 rounded hover:bg-indigo-700 flex items-center gap-1 shadow-sm disabled:opacity-50">
                  <IconPlus className="w-3 h-3" /> Add
                </button>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-1 bg-slate-100 p-2 text-[9px] font-bold text-slate-500 uppercase border-b border-slate-200">
              <div className="col-span-3 text-center">Line</div><div className="col-span-5 text-center">Model</div><div className="col-span-2 text-center">Time</div><div className="col-span-2 text-center">Edit</div>
            </div>

            <div className="overflow-y-auto custom-scrollbar flex-1 p-1 space-y-1" ref={taskListRef}>
              {scheduleData.length === 0 && <div className="text-center py-10 text-slate-300 text-xs">No tasks added</div>}

              {scheduleData.map((task, index) => {
                const isRunning = currentTimeFloat >= task.calculatedStart && currentTimeFloat <= task.finalEnd;
                const isHighlighted = task.id === highlightedTaskId;
                const isSelected = task.id === selectedTaskId;
                const lineName = lines.find(l => l.id === task.lineId)?.name || 'Unknown';
                return (
                  <div key={task.id} ref={el => taskRefs.current[task.id] = el}
                    className={`grid grid-cols-12 gap-1 items-center border rounded p-1.5 transition text-xs select-none relative ${isRunning ? 'bg-emerald-50 border-emerald-400 running-task' : (isHighlighted || isSelected) ? 'highlight-task' : 'bg-white border-slate-100 hover:border-indigo-300'}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, index)}
                    onDragEnter={(e) => handleDragEnter(e, index)}
                    onDragOver={(e) => e.preventDefault()}
                    onDragEnd={handleDrop}
                    onClick={() => { setSelectedTaskId(task.id); setHighlightedTaskId(task.id); }}
                  >
                    <div className="col-span-3 text-center flex items-center justify-center gap-1">
                      {/* Mobile Reorder Buttons */}
                      <div className="flex flex-col lg:hidden">
                        <button onClick={(e) => { e.stopPropagation(); moveTask(index, -1); }} className="text-slate-400 hover:text-indigo-600 leading-none text-[8px]">▲</button>
                        <button onClick={(e) => { e.stopPropagation(); moveTask(index, 1); }} className="text-slate-400 hover:text-indigo-600 leading-none text-[8px]">▼</button>
                      </div>
                      <div className="bg-slate-100 text-[9px] text-slate-600 px-1 py-0.5 rounded truncate font-bold inline-block max-w-full" title={lineName}>{lineName}</div>
                    </div>
                    <div className="col-span-5 min-w-0"><div className="font-bold text-slate-700 truncate" title={task.pno}>{task.pno}</div><div className="text-[9px] text-slate-400 truncate">{task.name}</div></div>
                    <div className="col-span-2 text-center text-[9px] text-slate-500"><div>{floatToTimeString(task.calculatedStart)}</div><div className="font-bold">{floatToTimeString(task.finalEnd)}</div></div>
                    <div className="col-span-2 flex justify-end gap-1">
                      <button onClick={(e) => { e.stopPropagation(); handleEditClick(task); }} className="p-1 text-slate-300 hover:text-indigo-600"><IconEdit size={12} /></button>
                      <button onClick={(e) => { e.stopPropagation(); handleDeleteTaskButton(task.id); }} className="p-1 text-slate-300 hover:text-red-500 cursor-pointer"><IconTrash size={12} /></button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="p-2 border-t border-slate-100 bg-white text-[10px] text-slate-600 flex flex-wrap gap-3 overflow-x-auto">
              {lines.map(line => {
                const count = tasks.filter(t => t.lineId === line.id).length;
                return <span key={line.id} className="whitespace-nowrap"><span className="font-bold text-indigo-600">{line.name}:</span> {count}</span>;
              })}
            </div>
          </div>
        </div>

        {/* --- RIGHT PANEL: GANTT --- */}
        <div className={`flex flex-col min-h-0 panel-transition w-full ${!isSidebarOpen ? 'flex h-full' : 'hidden lg:flex lg:w-2/3 xl:w-3/4'}`}>
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 h-full flex flex-col overflow-hidden">
            <div className="p-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
              <h2 className="font-bold text-sm text-slate-700 flex items-center gap-2">
                Gantt Chart
                <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="hidden lg:flex items-center text-indigo-600 hover:underline text-xs ml-2 bg-indigo-50 px-2 py-1 rounded border border-indigo-100">
                  {isSidebarOpen ? <IconList size={12} className="mr-1" /> : <IconLayers size={12} className="mr-1" />}
                  {isSidebarOpen ? 'Expand' : 'Split View'}
                </button>
              </h2>
              <div className="text-xs text-slate-400 hidden md:block">Drag graphs to reorder • Click & Del</div>
            </div>

            <div className="overflow-x-auto pb-4 flex-1 custom-scrollbar relative" onClick={handleBackgroundClick}>
              <div className="min-h-full relative" style={{ width: `${(END_HOUR_DISPLAY - START_HOUR_DISPLAY) * PIXELS_PER_HOUR}px` }}>
                {/* Time Grid */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
                  {Array.from({ length: END_HOUR_DISPLAY - START_HOUR_DISPLAY + 1 }).map((_, i) => {
                    const hour = START_HOUR_DISPLAY + i;
                    const leftPos = (hour - START_HOUR_DISPLAY) * PIXELS_PER_HOUR;
                    return (
                      <div key={hour} className="absolute top-0 bottom-0 border-l border-dashed border-slate-200" style={{ left: `${leftPos}px` }}>
                        <div className="absolute top-0 left-0 transform -translate-x-1/2 text-[10px] font-bold text-slate-400 bg-white/90 px-1 rounded-b border border-slate-100 z-20">{hour}:00</div>
                        <div className="absolute top-0 bottom-0 left-[60px] border-l border-dotted border-slate-100 h-full w-0"></div>
                      </div>
                    );
                  })}
                </div>
                {/* Breaks */}
                {BREAKS.map((brk, idx) => {
                  const startPx = (brk.start - START_HOUR_DISPLAY) * PIXELS_PER_HOUR;
                  const widthPx = (brk.end - brk.start) * PIXELS_PER_HOUR;
                  return (
                    <div key={idx} className="absolute top-0 bottom-0 bg-stripes-gray border-l border-r border-slate-300/40 z-0 opacity-60 pointer-events-none flex flex-col justify-center items-center" style={{ left: `${startPx}px`, width: `${widthPx}px` }}>
                      <div className="bg-white/80 px-1 py-3 rounded-full border border-slate-200 shadow-sm flex flex-col items-center justify-center gap-1 min-w-[20px]">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest whitespace-nowrap" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>{brk.name}</span>
                      </div>
                    </div>
                  );
                })}
                {/* Rows */}
                <div className="pt-8 flex flex-col gap-6 relative z-10 px-0 pb-10">
                  {lines.map((line) => {
                    const lineTasks = scheduleData.filter(t => t.lineId === line.id);
                    return (
                      <div key={line.id} className="relative h-24 border-b border-slate-100/50 pb-2">
                        <div className="sticky left-2 z-30 mb-6 flex flex-col items-start gap-1">
                          <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded shadow-sm font-bold opacity-90">{line.name}</span>
                        </div>
                        {lineTasks.map((task, idx) => (
                          <div key={task.id} className="absolute h-12 top-6 group z-20">
                            <div className={`absolute -top-5 z-30 text-[9px] font-bold text-slate-600 bg-white/95 px-2 py-0.5 rounded border border-slate-200 whitespace-nowrap transition-opacity shadow-sm pointer-events-none ${highlightedTaskId === task.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} style={{ left: `${(task.segments[0].start - START_HOUR_DISPLAY) * PIXELS_PER_HOUR}px` }}>{task.pno} - {task.name}</div>
                            {task.segments.map((seg, sIdx) => (
                              <div key={sIdx}
                                draggable // Added draggable
                                onDragStart={(e) => handleGraphDragStart(e, task)} // Added drag start
                                onDragOver={handleGraphDragOver} // Added drag over
                                onDrop={(e) => handleGraphDrop(e, task)} // Added drop
                                onMouseEnter={() => setHighlightedTaskId(task.id)} onMouseLeave={() => !selectedTaskId && setHighlightedTaskId(null)}
                                onClick={(e) => handleGraphClick(e, task)}
                                className={`absolute h-10 rounded-md shadow-sm flex flex-col items-center justify-center text-white text-[9px] overflow-hidden border border-white/20 z-20 transition-all ${task.color} ${selectedTaskId === task.id ? 'graph-bar-selected' : ''} hover:brightness-110 cursor-pointer`}
                                style={{ left: `${(seg.start - START_HOUR_DISPLAY) * PIXELS_PER_HOUR}px`, width: `${Math.max(1, (seg.width * PIXELS_PER_HOUR) - 1)}px` }} title={`Seq: ${task.sequence}\n${task.pno}: ${task.name}`}
                              >
                                {seg.width > 0.3 && (
                                  <div className="w-full h-full flex flex-col justify-center items-center leading-tight">
                                    <span className="truncate px-1 font-bold w-full text-center text-[10px]">{sIdx === 0 ? task.pno : '...'}</span>
                                    {sIdx === 0 && <div className="flex flex-col w-full items-center mt-0.5"><span className="text-[7px] opacity-90 truncate w-full text-center px-1">{task.name}</span><div className="flex items-center gap-0.5 bg-black/20 px-1.5 py-0.5 rounded-full mt-0.5 text-[8px]"><IconUser size={8} /> <span className="font-bold">{task.op}</span></div></div>}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ))}
                        <div className="absolute top-0 bottom-0 border-l-2 border-indigo-500 z-10 pointer-events-none" style={{ left: `${(timeStringToFloat(line.startTime) - START_HOUR_DISPLAY) * PIXELS_PER_HOUR}px` }}></div>
                        {lineEndTimes[line.id] && <div className="absolute top-0 bottom-0 border-l-2 border-slate-300 z-10 pointer-events-none opacity-50" style={{ left: `${(lineEndTimes[line.id] - START_HOUR_DISPLAY) * PIXELS_PER_HOUR}px` }}></div>}
                      </div>
                    );
                  })}
                </div>
                {/* Indicator */}
                {currentTimeFloat && currentTimeFloat >= START_HOUR_DISPLAY && currentTimeFloat <= END_HOUR_DISPLAY && (
                  <div className="absolute top-0 bottom-0 border-l-2 border-emerald-500 z-40 pointer-events-none shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ left: `${(currentTimeFloat - START_HOUR_DISPLAY) * PIXELS_PER_HOUR}px` }}><div className="absolute -top-1 -left-1.5 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div></div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- MODALS --- */}
      {isModalOpen && <TaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} dbData={dbData} onSave={handleSaveTask} initialData={editingTask} lines={lines} />}
      {confirmModal.show && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={(e) => e.stopPropagation()}>
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-xs w-full animate-in fade-in zoom-in-95">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="bg-red-100 text-red-600 p-2 rounded-full"><IconAlert /></div>
              <h3 className="font-bold text-slate-800 text-lg">Confirm Action</h3>
              <p className="text-sm text-slate-500">{confirmModal.message}</p>
              {confirmModal.detail && <div className="text-xs bg-slate-50 p-2 rounded w-full text-left font-mono border border-slate-200 whitespace-pre-line text-slate-600">{confirmModal.detail}</div>}
              <div className="flex gap-2 w-full mt-2"><button onClick={() => setConfirmModal({ show: false, message: '', detail: '', onConfirm: null })} className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50">Cancel</button><button onClick={confirmModal.onConfirm} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Confirm</button></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};