import { useState, useEffect, useMemo, useRef, useCallback, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import QuickPinchZoom, { make3dTransformValue } from 'react-quick-pinch-zoom';
import { 
  Home as HomeIcon, 
  Search, 
  Heart, 
  User as UserIcon, 
  Menu, 
  ChevronRight, 
  ChevronDown,
  Maximize2,
  Download,
  Star, 
  Album as AlbumIcon,
  Disc,
  Layers,
  ArrowLeft,
  X,
  Share2,
  CheckCircle2,
  Trophy,
  Flame,
  TrendingUp,
  LayoutGrid,
  Sparkles,
  Trash2,
  LogOut,
  PlusCircle,
  ImagePlus,
  Upload
} from 'lucide-react';
import { cn } from './lib/utils';
import { User, Album, Card, Tier } from './types';
import { MOCK_ALBUMS, MOCK_CARDS } from './constants';

// --- Components ---

const AchievementCard = ({ user }: { user: User }) => {
  return (
    <div className="bg-gradient-to-br from-zinc-900 to-black border border-white/10 rounded-[2.5rem] p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2 text-rose-400">
            <Heart className="w-4 h-4 fill-current" />
            <span className="text-[10px] font-black tracking-widest uppercase">已表达喜欢</span>
          </div>
          <p className="text-2xl font-black text-white tracking-tighter">
            {user.totalLikes || 0} <span className="text-sm font-bold text-zinc-500 ml-1">次</span>
          </p>
        </div>
        <div className="w-px h-10 bg-white/10" />
        <div className="flex-1 space-y-1 text-right">
          <div className="flex items-center gap-2 text-orange-400 justify-end">
            <span className="text-[10px] font-black tracking-widest uppercase">连续记录</span>
            <Flame className="w-4 h-4 fill-current" />
          </div>
          <p className="text-2xl font-black text-white tracking-tighter">
            {user.streakDays || 0} <span className="text-sm font-bold text-zinc-500 ml-1">天</span>
          </p>
        </div>
      </div>
    </div>
  );
};

const VoteFeedbackModal = ({ streak, isRestart, onClose }: { streak: number, isRestart: boolean, onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        className="bg-zinc-900 border border-white/10 p-8 rounded-[2.5rem] w-full max-w-sm text-center space-y-6 shadow-[0_0_50px_rgba(244,63,94,0.2)]"
        onClick={e => e.stopPropagation()}
      >
        <div className="relative">
          <div className="w-24 h-24 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto">
            <Heart className="w-12 h-12 text-rose-500 fill-current animate-pulse" />
          </div>
          {streak > 1 && (
            <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] font-black px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
              <Flame className="w-3 h-3 fill-current" />
              STREAK
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-white tracking-tight">
            {isRestart ? '重新开始记录喜欢' : `已连续第 ${streak} 天表达喜欢`}
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            {isRestart 
              ? '虽然断掉了，但爱意永不熄灭。从今天起，重新开启你的心动记录吧！' 
              : '每一天的坚持，都是对 TA 最纯粹的告白。继续保持这份心动吧！'}
          </p>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 bg-white text-black font-black rounded-2xl active:scale-95 transition-all shadow-xl"
        >
          我知道了
        </button>
      </motion.div>
    </motion.div>
  );
};

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const tabs = [
    { id: 'library', icon: Layers, label: '小卡图鉴' },
    { id: 'home', icon: Disc, label: '专辑图鉴' },
    { id: 'trends', icon: Heart, label: '成员表白' },
    { id: 'explore', icon: Sparkles, label: '人气小卡' },
    { id: 'profile', icon: UserIcon, label: '我的卡包' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full h-20 bg-[#0F0F1A]/95 backdrop-blur-xl border-t border-white/5 flex justify-around items-center px-2 pb-4 z-50 rounded-t-[2.5rem] shadow-[0px_-8px_32px_rgba(0,0,0,0.4)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={cn(
            "flex flex-col items-center justify-center transition-all duration-300 relative min-w-[64px]",
            activeTab === tab.id ? "scale-105" : "text-zinc-500"
          )}
        >
          {tab.id === 'trends' ? (
            <div className="flex flex-col items-center">
              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center -mt-12 shadow-lg transition-all duration-500 mb-1",
                activeTab === 'trends' 
                  ? "bg-gradient-to-br from-rose-400 to-rose-600 text-white shadow-rose-500/40 scale-110 animate-[heartbeat-glow_1.5s_infinite]" 
                  : "bg-zinc-800 text-zinc-400"
              )}>
                <tab.icon className={cn("w-6 h-6", activeTab === 'trends' && "fill-current")} />
              </div>
              <span className={cn(
                "text-[9px] font-bold transition-colors duration-300",
                activeTab === 'trends' ? "text-rose-400" : "text-zinc-500"
              )}>
                {tab.label}
              </span>
            </div>
          ) : (
            <>
              <tab.icon className={cn(
                "w-5 h-5 mb-1.5 transition-colors duration-300", 
                activeTab === tab.id ? "text-[#FFD700]" : "text-zinc-500"
              )} />
              <span className={cn(
                "text-[9px] font-bold transition-colors duration-300",
                activeTab === tab.id ? "text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#CD7F32]" : "text-zinc-500"
              )}>
                {tab.label}
              </span>
            </>
          )}
        </button>
      ))}
    </nav>
  );
};

const VoteReminderModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-zinc-900 border border-white/10 p-8 rounded-[2.5rem] w-full max-w-sm text-center space-y-6"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-20 h-20 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto">
          <Heart className="w-10 h-10 text-rose-500 fill-current animate-pulse" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-black text-white tracking-tight">今日表白已完成</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            每天只能为心仪的成员送出宝贵的心意哦！<br/>
            表白一旦投出不可取消，明天再来吧~
          </p>
        </div>
        <button 
          onClick={onClose}
          className="w-full py-4 bg-white text-black font-black rounded-2xl active:scale-95 transition-all"
        >
          我知道了
        </button>
      </motion.div>
    </motion.div>
  );
};

// --- Pages ---

const LoginPage = ({ onLogin }: { onLogin: (phone: string) => void }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col">
      <div className="relative h-[65%] overflow-hidden">
        <img 
          src="https://picsum.photos/seed/cortis-hero/800/1200" 
          alt="Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/30 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-xl">
            <h1 className="font-headline font-black text-5xl tracking-tighter text-rose-500">CORTIS</h1>
          </div>
        </div>
      </div>
      <div className="flex-1 bg-white rounded-t-[2.5rem] -mt-10 z-10 p-8 flex flex-col items-center justify-between shadow-[0px_-20px_40px_rgba(0,0,0,0.05)]">
        <div className="text-center space-y-2">
          <h2 className="font-headline font-bold text-2xl text-on-surface">欢迎来到粉丝俱乐部</h2>
          <p className="text-on-surface-variant/70 text-sm">在这里收集你的专属时刻</p>
        </div>
        
        <button 
          onClick={() => onLogin('13800138000')}
          className="w-full max-w-md h-14 bg-[#07C160] hover:bg-[#06ae56] text-white font-bold rounded-2xl flex items-center justify-center gap-3 shadow-lg shadow-[#07C160]/20 active:scale-[0.98] transition-all"
        >
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-[#07C160] rounded-full" />
          </div>
          <span>微信一键登录并验证手机号</span>
        </button>

        <div className="flex items-center gap-2 opacity-40 text-[10px]">
          <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
          <p>继续登录代表您已阅读并同意《隐私政策》</p>
        </div>
      </div>
    </div>
  );
};

const NewsTicker = () => {
  return (
    <div className="bg-slate-900/60 backdrop-blur-md rounded-full py-2 px-4 mb-8 border border-white/5 overflow-hidden">
      <motion.div 
        animate={{ x: [400, -800] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex gap-8 items-center text-xs font-medium text-rose-200 whitespace-nowrap"
      >
        <span><span className="text-rose-400">User Xiaoqi</span> 为 MINA 投喂了 ❤️</span>
        <span><span className="text-rose-400">Fan9921</span> 为 HARU 投喂了 ❤️</span>
        <span><span className="text-rose-400">K-PopLover</span> 为 SOO 投喂了 ❤️</span>
        <span><span className="text-rose-400">Starlight</span> 为 JIA 投喂了 ❤️</span>
      </motion.div>
    </div>
  );
};

const PosterPreview = ({ user, onBack }: { user: User, onBack: () => void }) => {
  return (
    <div className="fixed inset-0 z-[110] bg-surface-container-low flex flex-col">
      {/* 🚀 核心修改：改为 pt-[55px] pb-4 items-end */}
      <header className="glass-morphism fixed top-0 z-50 flex justify-between items-end w-full px-6 pt-[55px] pb-4">
        <button onClick={onBack} className="text-rose-400 p-2"><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="font-headline font-bold text-lg">海报预览</h1>
        <button className="text-rose-400 p-2"><Menu className="w-6 h-6" /></button>
      </header>

      <main className="flex-1 flex flex-col items-center pt-24 pb-32 px-6 overflow-y-auto no-scrollbar">
        <div className="w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden flex flex-col relative">
          <div className="px-8 pt-10 pb-6 text-center">
            <span className="text-primary text-xs font-black tracking-widest mb-1 block uppercase">Cortis</span>
            <h2 className="font-headline font-extrabold text-2xl tracking-tight">{user.nickname} 的专属卡册</h2>
          </div>
          
          <div className="grid grid-cols-3 gap-0.5 bg-zinc-100">
            {MOCK_CARDS.concat(MOCK_CARDS).slice(0, 12).map((card, i) => (
              <div key={i} className="aspect-[2/3] overflow-hidden">
                <img src={card.image} alt="Card" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <div className="px-8 py-8 flex justify-between items-end">
            <div className="max-w-[65%]">
              <p className="text-primary font-bold text-sm tracking-tight mb-1">ECHO 系列已集齐！</p>
              <p className="text-zinc-400 text-xs font-medium">我的 Cortis 收藏：{user.haveList.length} 张</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="w-12 h-12 bg-zinc-100 rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-zinc-300 rounded-sm" />
              </div>
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">CORTIS</span>
            </div>
          </div>
        </div>
      </main>

      <nav className="glass-morphism fixed bottom-0 left-0 w-full flex justify-around items-center px-8 pb-8 pt-4 rounded-t-3xl shadow-lg">
        <button className="flex-1 bg-white text-zinc-600 rounded-full py-3 mr-2 shadow-sm font-bold text-sm flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-rose-400" />
          保存到相册
        </button>
        <button className="flex-1 bg-[#07C160] text-white rounded-full py-3 ml-2 shadow-lg font-bold text-sm flex items-center justify-center gap-2">
          <Share2 className="w-4 h-4" />
          分享给他人
        </button>
      </nav>
    </div>
  );
};

const TIER_CONFIG = {
  L1: {
    id: 'L1',
    name: "初阶见习生",
    min: 0,
    max: 9,
    icon: "🌱",
    color: "text-[#99C95D]",
    badge: "🌱",
    bgClass: "bg-white border-zinc-100",
    progressClass: "bg-[#99C95D]",
    textClass: "text-zinc-900",
    subTextClass: "text-zinc-400",
    nextTier: "心动收集者"
  },
  L2: {
    id: 'L2',
    name: "心动收集者",
    min: 10,
    max: 29,
    icon: "🌿",
    color: "text-pink-400",
    badge: "✨",
    bgClass: "bg-pink-50/50 border-pink-100 shadow-[0_0_15px_rgba(255,183,197,0.1)]",
    progressClass: "bg-pink-400",
    textClass: "text-pink-700",
    subTextClass: "text-pink-500/60",
    nextTier: "资深鉴赏家"
  },
  L3: {
    id: 'L3',
    name: "资深鉴赏家",
    min: 30,
    max: 59,
    icon: "☘️",
    color: "text-purple-400",
    badge: "🔮",
    bgClass: "bg-white/10 backdrop-blur-xl border-white/20 shadow-2xl",
    progressClass: "bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]",
    textClass: "text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-blue-800 drop-shadow-sm",
    subTextClass: "text-purple-900/40",
    nextTier: "首席卡册主"
  },
  L4: {
    id: 'L4',
    name: "首席卡册主",
    min: 60,
    max: 89,
    icon: "🍀",
    color: "text-rose-500",
    badge: "👑",
    bgClass: "bg-gradient-to-br from-rose-50 to-orange-50 border-rose-200 shadow-xl",
    progressClass: "bg-gradient-to-r from-rose-400 to-orange-400",
    textClass: "text-transparent bg-clip-text bg-gradient-to-r from-rose-700 to-orange-700 drop-shadow-sm",
    subTextClass: "text-rose-800/40",
    nextTier: "殿堂级卡神"
  },
  L5: {
    id: 'L5',
    name: "殿堂级卡神",
    min: 90,
    max: 100,
    icon: "💎",
    color: "text-cyan-400",
    badge: "💎",
    bgClass: "bg-gradient-to-br from-cyan-400 via-purple-400 to-pink-400 border-white/30 shadow-[0_0_30px_rgba(6,182,212,0.4)]",
    progressClass: "bg-white/80",
    textClass: "text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.2)] font-black",
    subTextClass: "text-white/80 font-bold",
    nextTier: "已达顶峰"
  }
};

const getTierId = (p: number) => {
  if (p < 10) return 'L1';
  if (p < 30) return 'L2';
  if (p < 60) return 'L3';
  if (p < 90) return 'L4';
  return 'L5';
};

const ExplorePage = ({ 
  user,
  cards,
  onToggleLike,
  onToggleHave,
  onToggleWish,
  onPreviewImage
}: { 
  user: User,
  cards: Card[],
  onToggleLike: (id: string) => void,
  onToggleHave: (id: string) => void,
  onToggleWish: (id: string) => void,
  onPreviewImage: (src: string) => void
}) => {
  const [activeMember, setActiveMember] = useState('全部');
  const [showAllMembers, setShowAllMembers] = useState(false);

  const members = useMemo(() => {
    const uniqueMembers = Array.from(new Set(cards.map(c => c.memberName)));
    return ['全部', ...uniqueMembers];
  }, [cards]);

  const filteredCards = useMemo(() => {
    const base = activeMember === '全部' ? cards : cards.filter(c => c.memberName === activeMember);
    // Sort by totalHeat descending for the ranking feel
    return [...base].sort((a, b) => b.totalHeat - a.totalHeat);
  }, [activeMember, cards]);

  return (
    <div className="pt-6 pb-32 px-6 space-y-8">
      <div className="pl-2 border-l-4 border-pink-400">
        <h1 className="font-headline text-3xl font-extrabold tracking-tight">小卡人气图鉴</h1>
        <p className="text-zinc-400 text-sm font-medium">汇集全球社区的热门小卡图鉴。</p>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1 flex gap-3 overflow-x-auto no-scrollbar py-1">
          {members.map((member, i) => (
            <button 
              key={member}
              onClick={(e) => {
                setActiveMember(member);
                e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
              }}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all",
                activeMember === member ? "bg-secondary-container text-on-secondary-container shadow-sm" : "bg-surface-container-highest text-zinc-500"
              )}
            >
              {i === 0 ? '全部' : `成员${i}`}
            </button>
          ))}
        </div>
        <button 
          onClick={() => setShowAllMembers(true)}
          className="flex-none w-10 h-10 bg-surface-container-highest rounded-full flex items-center justify-center text-zinc-500 active:scale-90 transition-all shadow-sm"
        >
          <LayoutGrid className="w-5 h-5" />
        </button>
      </div>

      <AnimatePresence>
        {showAllMembers && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end"
            onClick={() => setShowAllMembers(false)}
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full bg-white rounded-t-[2.5rem] p-8 space-y-6 max-h-[70vh] overflow-y-auto no-scrollbar"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black tracking-tighter">全部分类</h3>
                <button onClick={() => setShowAllMembers(false)} className="p-2 bg-zinc-100 rounded-full">
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {members.map((member, i) => (
                  <button 
                    key={member}
                    onClick={() => {
                      setActiveMember(member);
                      setShowAllMembers(false);
                    }}
                    className={cn(
                      "p-4 rounded-2xl transition-all border text-center",
                      activeMember === member ? "bg-rose-50 border-rose-100 text-rose-600 font-bold" : "bg-zinc-50 border-transparent text-zinc-500"
                    )}
                  >
                    <p className="text-xs">{i === 0 ? '全部' : `成员${i}`}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-4">
        {filteredCards.map((card, i) => {
          const isLiked = user.likedCardIds.includes(card.id);
          const isHave = user.haveList.includes(card.id);
          const isWish = user.wishList.includes(card.id);

          return (
            <div key={card.id} className="flex flex-col gap-3 group">
              <div className="photocard-aspect w-full relative rounded-xl overflow-hidden bg-zinc-100">
                <img src={card.image} alt={card.cardName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button 
                  onClick={() => onPreviewImage(card.image)}
                  className="absolute top-2 left-2 w-8 h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm active:scale-90 transition-all z-10"
                >
                  <Maximize2 className="w-4 h-4 text-zinc-600" />
                </button>
                {isWish && (
                  <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm text-rose-500 rounded-full flex items-center justify-center shadow-lg z-10 p-1">
                    <Heart className="w-3 h-3 fill-current" />
                  </div>
                )}
                {/* Collector Badge for L4+ */}
                {isHave && (getTierId((user.haveList.length / cards.length) * 100) === 'L4' || getTierId((user.haveList.length / cards.length) * 100) === 'L5') && (
                  <div className="absolute bottom-2 right-2 bg-yellow-400/90 backdrop-blur-sm p-1 rounded-md shadow-lg z-10">
                    <Star className="w-2.5 h-2.5 text-black fill-current" />
                  </div>
                )}
              </div>
              <div className="px-1 space-y-1 text-center">
                <h3 className="font-bold text-sm">{card.memberName}</h3>
                <p className="text-xs text-zinc-400">{card.cardName}</p>
                <div className="flex justify-center">
                  <button 
                    onClick={() => onToggleLike(card.id)}
                    className="flex items-center gap-1.5 py-1 transition-all active:scale-95 group/like"
                  >
                    <Heart className={cn(
                      "w-3.5 h-3.5 transition-colors",
                      isLiked ? "text-rose-500 fill-current" : "text-zinc-300 group-hover/like:text-rose-300"
                    )} />
                    <span className={cn(
                      "text-[11px] font-black tracking-tight",
                      isLiked ? "text-rose-600" : "text-zinc-400"
                    )}>
                      累计表白：{(card.totalHeat || 0).toLocaleString()}
                    </span>
                  </button>
                </div>
                <div className="flex gap-2 pt-1">
                  <button 
                    onClick={() => onToggleHave(card.id)}
                    className={cn(
                      "flex-1 text-[10px] font-bold py-2 rounded-lg transition-all",
                      isHave ? "bg-emerald-500 text-white" : "bg-zinc-100 text-zinc-500"
                    )}
                  >
                    我有
                  </button>
                  <button 
                    onClick={() => onToggleWish(card.id)}
                    className={cn(
                      "flex-1 text-[10px] font-bold py-2 rounded-lg transition-all",
                      isWish ? "bg-rose-500 text-white" : "bg-rose-50 text-rose-400"
                    )}
                  >
                    想要
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const HomePage = ({ 
  user, 
  albums, 
  onSelectAlbum, 
  onToggleLike 
}: { 
  user: User, 
  albums: Album[], 
  onSelectAlbum: (album: Album) => void,
  onToggleLike: (id: string) => void
}) => {
  const [activeEraId, setActiveEraId] = useState('era-1');
  const [showEraSelector, setShowEraSelector] = useState(false);

  const uniqueEras = useMemo(() => {
    const eras: { [key: string]: Album } = {};
    albums.forEach(album => {
      if (!eras[album.eraId]) {
        eras[album.eraId] = album;
      }
    });
    return Object.values(eras);
  }, [albums]);

  const activeEra = useMemo(() => 
    uniqueEras.find(e => e.eraId === activeEraId) || uniqueEras[0]
  , [activeEraId, uniqueEras]);

  const displayedAlbums = useMemo(() => {
    return albums.filter(a => a.eraId === activeEraId);
  }, [activeEraId, albums]);

  return (
    <div className="pt-6 pb-32 px-6 space-y-4">
      <header className="space-y-0.5">
        <div className="flex justify-between items-center mb-1">
          <p className="text-[10px] font-bold text-zinc-400 tracking-[0.2em] uppercase">回归时间线</p>
        </div>
        <div className="relative">
          <div className="absolute top-[50px] left-0 right-0 h-[1px] border-t border-dashed border-zinc-200 z-0" />
          <div className="flex gap-5 overflow-x-auto no-scrollbar py-3 relative z-10">
            {uniqueEras.map((era, idx) => (
              <button 
                key={era.eraId}
                onClick={(e) => {
                  setActiveEraId(era.eraId);
                  e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                }}
                className={cn(
                  "flex-none flex flex-col items-center group transition-all",
                  activeEraId === era.eraId ? "opacity-100" : "opacity-40"
                )}
              >
                <span className={cn("text-[9px] font-bold mb-1.5", activeEraId === era.eraId ? "text-rose-500" : "text-zinc-400")}>{era.releaseDate.split('-')[0]}</span>
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-md relative z-10",
                  activeEraId === era.eraId 
                    ? "bg-rose-500 text-white scale-105 ring-4 ring-white" 
                    : "bg-white text-zinc-400 border-4 border-white shadow-sm"
                )}>
                  {idx === 0 ? <Star className="w-5 h-5 fill-current" /> : <AlbumIcon className="w-5 h-5" />}
                </div>
                <span className={cn(
                  "mt-2 text-[9px] font-bold max-w-[70px] text-center leading-tight",
                  activeEraId === era.eraId ? "text-rose-600" : "text-zinc-500"
                )}>{era.title}</span>
              </button>
            ))}
            <button 
              onClick={() => setShowEraSelector(true)}
              className="flex-none flex flex-col items-center group transition-all"
            >
              <span className="text-[9px] font-bold mb-1.5 text-rose-500 animate-pulse">全部</span>
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-rose-400 to-rose-600 text-white shadow-lg shadow-rose-200 ring-4 ring-white transition-transform group-hover:scale-110 relative z-10">
                <ChevronRight className="w-5 h-5" />
              </div>
              <span className="mt-2 text-[9px] font-bold text-rose-600">查看全部</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {showEraSelector && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end"
            onClick={() => setShowEraSelector(false)}
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full bg-white rounded-t-[2.5rem] p-8 space-y-6 max-h-[80vh] overflow-y-auto no-scrollbar"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black tracking-tighter">回归历史档案</h3>
                <button onClick={() => setShowEraSelector(false)} className="p-2 bg-zinc-100 rounded-full"><X className="w-5 h-5 text-zinc-400" /></button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {uniqueEras.map((era) => (
                  <button 
                    key={era.eraId}
                    onClick={() => {
                      setActiveEraId(era.eraId);
                      setShowEraSelector(false);
                    }}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-2xl transition-all border",
                      activeEraId === era.eraId ? "bg-rose-50 border-rose-100" : "bg-zinc-50 border-transparent"
                    )}
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm">
                      <img src={era.coverImage} alt={era.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">{era.releaseDate}</p>
                      <h4 className="font-bold text-sm">{era.title}</h4>
                    </div>
                    {activeEraId === era.eraId && <CheckCircle2 className="w-5 h-5 text-rose-500" />}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="space-y-4">
        <div className="inline-flex items-center px-2.5 py-0.5 bg-rose-100 text-rose-600 rounded-full text-[9px] font-bold tracking-widest uppercase">
          专辑档案
        </div>
        <h2 className="font-headline text-2xl font-extrabold tracking-tighter text-on-surface leading-tight">
          {activeEra.title} <span className="text-secondary font-medium text-lg ml-1">(迷你一辑)</span>
        </h2>

        <div className="space-y-4">
          {displayedAlbums.map(album => {
            const isLiked = user.likedAlbumIds.includes(album.id);
            return (
              <div 
                key={album.id}
                onClick={() => onSelectAlbum(album)}
                className="flex items-center bg-white p-3 rounded-2xl gap-3 shadow-[0px_2px_12px_rgba(0,0,0,0.03)] active:scale-[0.98] transition-all cursor-pointer border border-zinc-50"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm flex-none">
                  <img src={album.coverImage} alt={album.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="px-1.5 py-0.5 bg-zinc-100 text-zinc-500 text-[7px] font-black rounded-md uppercase tracking-widest flex-none">{album.versionName}</span>
                    <h3 className="font-headline font-bold text-sm truncate">{album.title}</h3>
                  </div>
                  <p className="text-[9px] text-zinc-400 font-medium mb-1.5 uppercase">发布日期：{album.releaseDate}</p>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-zinc-400">官方售价</span>
                      <span className="font-black text-zinc-900">¥{album.price}</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-zinc-400">预售销量</span>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-2.5 h-2.5 text-emerald-400" />
                        <span className="font-bold text-emerald-600">{(album.sales || 0).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleLike(album.id);
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center px-2 py-3 rounded-xl min-w-[48px] transition-all active:scale-90",
                    isLiked ? "bg-rose-500 text-white shadow-lg shadow-rose-200" : "bg-rose-50/50 text-rose-400"
                  )}
                >
                  <Heart className={cn("w-4 h-4", isLiked && "fill-current")} />
                  <span className={cn("text-[8px] font-black mt-1", isLiked ? "text-white" : "text-rose-600")}>
                    {(album.globalHeat / 1000000).toFixed(1)}M
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

const ImagePreviewModal = ({ src, onClose }: { src: string, onClose: () => void }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  
  const onUpdate = useCallback(({ x, y, scale }: { x: number, y: number, scale: number }) => {
    if (imgRef.current) {
      const value = make3dTransformValue({ x, y, scale });
      imgRef.current.style.setProperty('transform', value);
    }
  }, []);

  const handleDownload = async () => {
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cortis-image-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-sm flex flex-col"
    >
      <header className="h-20 flex items-center px-6 justify-between text-white relative z-10">
        <button 
          onClick={onClose}
          className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full backdrop-blur-md"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="flex gap-3">
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full font-bold text-xs shadow-lg active:scale-95 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>保存图片</span>
          </button>
        </div>
      </header>
      
      <div className="flex-1 relative overflow-hidden flex items-center justify-center">
        <QuickPinchZoom onUpdate={onUpdate} wheelScaleFactor={1.1} draggableUnZoomed={false}>
          <img 
            ref={imgRef}
            src={src} 
            alt="Preview" 
            className="max-w-full max-h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </QuickPinchZoom>
      </div>

      <footer className="p-8 text-center text-white/40 text-[10px] font-medium tracking-widest uppercase">
        双指捏合或双击可放大缩小
      </footer>
    </motion.div>
  );
};

const AlbumDetailPage = ({ 
  album, 
  user,
  onBack,
  onToggleLike,
  onPreviewImage
}: { 
  album: Album, 
  user: User,
  onBack: () => void,
  onToggleLike: (id: string) => void,
  onPreviewImage: (src: string) => void
}) => {
  const [activeTab, setActiveTab] = useState(album.inclusions[0] || '小卡');
  const [showConfig, setShowConfig] = useState(false);

  const isLiked = user.likedAlbumIds.includes(album.id);

  return (
    <div className="fixed inset-0 z-50 bg-surface overflow-y-auto no-scrollbar">
      {/* 🚀 核心修改：改为 pt-[55px] pb-3 items-end */}
      <header className="sticky top-0 w-full z-50 glass-morphism flex justify-between items-end px-6 pt-[55px] pb-3">
        <button onClick={onBack} className="p-2 hover:bg-rose-50 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-zinc-500" />
        </button>
        <h1 className="font-headline font-bold text-lg">专辑详情</h1>
        <button 
          onClick={() => onToggleLike(album.id)}
          className={cn(
            "p-2 rounded-full transition-all active:scale-90",
            isLiked ? "bg-rose-50 text-rose-500" : "hover:bg-rose-50 text-rose-400"
          )}
        >
          <Heart className={cn("w-6 h-6", isLiked && "fill-current")} />
        </button>
      </header>

      <main className="pt-4 pb-32 px-6 space-y-4">
        <section className="space-y-3">
          <div className="w-full aspect-[4/3] rounded-[1.5rem] overflow-hidden shadow-lg">
            <img src={album.coverImage} alt="Cover" className="w-full h-full object-cover" />
          </div>
          
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-zinc-100 flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-lg font-black tracking-tight leading-tight">{album.title}</h2>
              <p className="text-zinc-400 text-[9px] font-bold mt-0.5 uppercase tracking-widest">{album.releaseDate} 发布</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className={cn(
                "flex items-center gap-1 px-3 py-1 rounded-full transition-all",
                isLiked ? "bg-rose-500 text-white" : "bg-rose-50 text-rose-500"
              )}>
                <Heart className={cn("w-3 h-3", isLiked ? "fill-white" : "fill-current")} />
                <span className="text-[10px] font-black">{(album.globalHeat / 10000).toFixed(0)}W</span>
              </div>
              <button 
                onClick={() => setShowConfig(true)}
                className="flex items-center gap-1 px-3 py-1.5 bg-zinc-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-zinc-200"
              >
                <span>查看官方配置</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </section>

        <div className="space-y-6">
          <div className="flex gap-8 overflow-x-auto no-scrollbar border-b border-zinc-100">
            {album.inclusions.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "pb-3 text-sm font-bold transition-all relative whitespace-nowrap",
                  activeTab === tab ? "text-rose-500" : "text-zinc-400"
                )}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="inclusionTab" className="absolute bottom-0 left-0 w-full h-0.5 bg-rose-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[1,2,3,4,5,6].map(i => {
              const imgSrc = `https://picsum.photos/seed/inclusion-${i}/400/600`;
              return (
                <div key={i} className="group space-y-2">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-100 shadow-sm group-hover:shadow-md transition-all relative">
                    <img src={imgSrc} alt="Inclusion" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => onPreviewImage(imgSrc)}
                      className="absolute top-2 right-2 w-8 h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm active:scale-90 transition-all"
                    >
                      <Maximize2 className="w-4 h-4 text-zinc-600" />
                    </button>
                  </div>
                  <p className="text-xs font-bold text-center">{activeTab} #{i}</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <AnimatePresence>
        {showConfig && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col"
          >
            <header className="h-16 flex items-center px-6 justify-between text-white">
              <button onClick={() => setShowConfig(false)}><X className="w-6 h-6" /></button>
              <span className="font-bold">配置详情</span>
              <div className="w-6" /> {/* Spacer to keep title centered */}
            </header>
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 relative group/config">
              <img src={album.configImage} alt="Config" className="w-full rounded-xl" />
              <button 
                onClick={() => onPreviewImage(album.configImage)}
                className="absolute top-8 right-8 w-12 h-12 bg-white/90 backdrop-blur-xl rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-all"
              >
                <Maximize2 className="w-6 h-6 text-zinc-900" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
const FeedbackModal = ({ onClose }: { onClose: () => void }) => {
  const [formData, setFormData] = useState({
    cardName: '',
    series: '',
    member: '',
    image: null as File | null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.cardName || !formData.series) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-md flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="w-full max-w-sm bg-white rounded-[2.5rem] p-8 space-y-6 relative overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {isSuccess ? (
          <div className="py-12 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black tracking-tight">提交成功</h3>
              <p className="text-sm text-zinc-500 font-medium">管理员正在审核中，感谢你的贡献！</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <h3 className="text-xl font-black tracking-tighter">纠错与补全</h3>
                <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">发现缺卡？告诉我们</p>
              </div>
              <button onClick={onClose} className="p-2 bg-zinc-100 rounded-full">
                <X className="w-5 h-5 text-zinc-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-4">
                {/* Image Upload Simulation */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-1">卡面图片</label>
                  <label className="flex flex-col items-center justify-center w-full aspect-[3/2] border-2 border-dashed border-zinc-100 rounded-2xl bg-zinc-50/50 hover:bg-zinc-50 transition-colors cursor-pointer group relative overflow-hidden">
                    {formData.image ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-emerald-50">
                        <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                        <span className="absolute bottom-4 text-[10px] font-black text-emerald-600 uppercase">已选择图片</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center space-y-2">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                          <ImagePlus className="w-5 h-5 text-rose-400" />
                        </div>
                        <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">从相册选择</span>
                      </div>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          setFormData(prev => ({ ...prev, image: e.target.files![0] }));
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-1">卡片名称 *</label>
                  <input 
                    required
                    type="text"
                    placeholder="例如：A版自拍"
                    value={formData.cardName}
                    onChange={e => setFormData(prev => ({ ...prev, cardName: e.target.value }))}
                    className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500/50 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-1">所属系列 *</label>
                  <input 
                    required
                    type="text"
                    placeholder="例如：PB Ver. / Limited"
                    value={formData.series}
                    onChange={e => setFormData(prev => ({ ...prev, series: e.target.value }))}
                    className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500/50 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest ml-1">成员</label>
                  <input 
                    type="text"
                    placeholder="例如：MINA"
                    value={formData.member}
                    onChange={e => setFormData(prev => ({ ...prev, member: e.target.value }))}
                    className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500/50 transition-all"
                  />
                </div>
              </div>

              <button 
                disabled={isSubmitting || !formData.cardName || !formData.series}
                type="submit"
                className={cn(
                  "w-full py-5 rounded-2xl font-black text-sm tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl",
                  isSubmitting || !formData.cardName || !formData.series
                    ? "bg-zinc-100 text-zinc-400 cursor-not-allowed"
                    : "bg-zinc-900 text-white hover:bg-black"
                )}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    提交反馈
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

const LibraryPage = ({ 
  user, 
  cards,
  onToggleHave, 
  onToggleWish,
  onPreviewImage
}: { 
  user: User, 
  cards: Card[],
  onToggleHave: (id: string) => void, 
  onToggleWish: (id: string) => void,
  onPreviewImage: (src: string) => void
}) => {
  const [selectedAlbumId, setSelectedAlbumId] = useState(MOCK_ALBUMS[0].id);
  const [activeSet, setActiveSet] = useState('PB Ver.');
  const [showAllAlbums, setShowAllAlbums] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const albumRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  useEffect(() => {
    if (selectedAlbumId && albumRefs.current[selectedAlbumId]) {
      albumRefs.current[selectedAlbumId]?.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
  }, [selectedAlbumId]);

  const [setLikes, setSetLikes] = useState<{ [key: string]: number }>({
    'PB Ver.': 1245,
    'Limited': 892,
    'Benefits': 567,
    'Event': 324
  });
  const [userLikedSets, setUserLikedSets] = useState<string[]>([]);

  const filteredCards = useMemo(() => {
    return cards.filter(c => c.albumId === selectedAlbumId && c.setName === activeSet);
  }, [selectedAlbumId, activeSet, cards]);

  const selectedAlbum = useMemo(() => 
    MOCK_ALBUMS.find(a => a.id === selectedAlbumId)
  , [selectedAlbumId]);

  const progress = useMemo(() => {
    const total = cards.filter(c => c.albumId === selectedAlbumId && c.setName === activeSet).length;
    const owned = cards.filter(c => c.albumId === selectedAlbumId && c.setName === activeSet && user.haveList.includes(c.id)).length;
    return { owned, total };
  }, [selectedAlbumId, activeSet, user.haveList, cards]);

  return (
    <div className="pt-4 pb-32 px-6 space-y-6">
      <div className="space-y-4">
        <div className="flex overflow-x-auto gap-6 no-scrollbar pb-2 -mx-6 px-6">
          {MOCK_ALBUMS.map(album => (
            <button 
              key={album.id}
              ref={el => albumRefs.current[album.id] = el}
              onClick={() => {
                setSelectedAlbumId(album.id);
              }}
              className={cn(
                "flex-none flex flex-col items-center gap-2 transition-all",
                selectedAlbumId === album.id ? "scale-105" : "opacity-70 hover:opacity-100"
              )}
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl transition-all duration-300 flex items-center justify-center relative",
                selectedAlbumId === album.id 
                  ? "ring-[3px] ring-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.3)]" 
                  : "opacity-40 grayscale-[0.8]"
              )}>
                <div className="w-full h-full rounded-2xl overflow-hidden">
                  <img src={album.coverImage} alt={album.title} className="w-full h-full object-cover" />
                </div>
              </div>
              <span className={cn(
                "text-[10px] tracking-tight max-w-[70px] truncate transition-colors",
                selectedAlbumId === album.id ? "font-black text-rose-900" : "font-bold text-zinc-500"
              )}>
                {album.title}
              </span>
            </button>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold text-zinc-400 tracking-[0.2em] uppercase">专辑系列</p>
          <button 
            onClick={() => setShowAllAlbums(true)}
            className="text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-1"
          >
            全部 <ChevronDown className="w-3 h-3" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showAllAlbums && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end"
            onClick={() => setShowAllAlbums(false)}
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full bg-white rounded-t-[2.5rem] p-8 space-y-6 max-h-[80vh] overflow-y-auto no-scrollbar"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black tracking-tighter">卡面版本</h3>
                <button onClick={() => setShowAllAlbums(false)} className="p-2 bg-zinc-100 rounded-full">
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {MOCK_ALBUMS.map((album) => (
                  <button 
                    key={album.id}
                    onClick={() => {
                      setSelectedAlbumId(album.id);
                      setShowAllAlbums(false);
                    }}
                    className={cn(
                      "flex flex-col items-center gap-2 p-2 rounded-2xl transition-all border",
                      selectedAlbumId === album.id ? "bg-rose-50 border-rose-100" : "bg-zinc-50 border-transparent"
                    )}
                  >
                    <div className="w-16 h-16 rounded-full overflow-hidden shadow-sm">
                      <img src={album.coverImage} alt={album.title} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[9px] font-bold text-center leading-tight truncate w-full px-1">{album.title}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-end">
        <div className="space-y-0.5">
          <div className="inline-flex items-center px-2 py-0.5 bg-rose-50 text-rose-500 rounded-md text-[8px] font-black uppercase tracking-widest border border-rose-100/50">
            {activeSet}
          </div>
          <h2 className="text-3xl font-black tracking-tighter uppercase">{selectedAlbum?.title}</h2>
          <div className="flex items-center gap-3 min-h-[24px]">
            <div className="h-2 w-32 bg-zinc-100 rounded-full overflow-hidden p-0.5 border border-zinc-200/50">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress.total > 0 ? (progress.owned / progress.total) * 100 : 0}%` }}
                className={cn(
                  "h-full rounded-full transition-all duration-700",
                  progress.owned > 0 
                    ? "bg-gradient-to-r from-emerald-400 to-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)]" 
                    : "bg-zinc-200"
                )} 
              />
            </div>
            <div className="flex items-baseline gap-1">
              <span className={cn("text-xs font-black transition-colors", progress.owned > 0 ? "text-emerald-600" : "text-zinc-400")}>
                {progress.owned}
              </span>
              <span className="text-[10px] font-bold text-zinc-400">/ {progress.total} 已收集</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => {
              const isLiked = userLikedSets.includes(activeSet);
              if (isLiked) {
                setUserLikedSets(prev => prev.filter(s => s !== activeSet));
                setSetLikes(prev => ({ ...prev, [activeSet]: prev[activeSet] - 1 }));
              } else {
                setUserLikedSets(prev => [...prev, activeSet]);
                setSetLikes(prev => ({ ...prev, [activeSet]: prev[activeSet] + 1 }));
              }
            }}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all active:scale-95",
              userLikedSets.includes(activeSet) 
                ? "bg-rose-500 border-rose-600 text-white shadow-md shadow-rose-200" 
                : "bg-rose-50 border-rose-100 text-rose-500"
            )}
          >
            <Heart className={cn("w-3 h-3", userLikedSets.includes(activeSet) && "fill-current")} />
            <span className="text-[10px] font-black uppercase tracking-widest">
              {userLikedSets.includes(activeSet) ? '已赞' : '热门'} {setLikes[activeSet] || 0}
            </span>
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {['PB Ver.', 'Limited', 'Benefits', 'Event'].map(set => (
          <button 
            key={set}
            onClick={(e) => {
              setActiveSet(set);
              e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }}
            className={cn(
              "flex-none px-6 py-2.5 rounded-full text-[11px] font-black tracking-widest uppercase transition-all",
              activeSet === set ? "bg-rose-500 text-white shadow-lg shadow-rose-200" : "bg-zinc-100 text-zinc-400"
            )}
          >
            {set}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5">
        {filteredCards.map(card => {
          const isHave = user.haveList.includes(card.id);
          const isWish = user.wishList.includes(card.id);

          return (
            <div key={card.id} className="flex flex-col gap-3 group">
              <div className={cn(
                "photocard-aspect w-full relative rounded-2xl overflow-hidden bg-zinc-50 transition-all duration-700 shadow-sm group-hover:shadow-md",
                !isHave && "opacity-90"
              )}>
                <img src={card.image} alt={card.cardName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <button 
                  onClick={() => onPreviewImage(card.image)}
                  className="absolute top-2 left-2 w-8 h-8 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm active:scale-90 transition-all z-10"
                >
                  <Maximize2 className="w-4 h-4 text-zinc-600" />
                </button>
                {isWish && (
                  <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm text-rose-500 rounded-full flex items-center justify-center shadow-lg z-10 p-1">
                    <Heart className="w-3 h-3 fill-current" />
                  </div>
                )}
                {/* Collector Badge for L4+ */}
                {isHave && (getTierId((user.haveList.length / cards.length) * 100) === 'L4' || getTierId((user.haveList.length / cards.length) * 100) === 'L5') && (
                  <div className="absolute bottom-2 right-2 bg-yellow-400/90 backdrop-blur-sm p-1 rounded-md shadow-lg z-10">
                    <Star className="w-2.5 h-2.5 text-black fill-current" />
                  </div>
                )}
              </div>
              <div className="px-1.5 py-1 text-center">
                <div className="flex flex-col items-center">
                  <h3 className="font-black text-[15px] tracking-tighter text-zinc-900 leading-none mb-1">{card.memberName}</h3>
                  <div className="flex items-center justify-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-zinc-300" />
                    <p className="text-[9px] text-zinc-400 font-black uppercase tracking-widest">{card.cardName}</p>
                  </div>
                </div>
                
                <div className="flex gap-1.5 mt-4">
                  <button 
                    onClick={() => onToggleHave(card.id)}
                    className={cn(
                      "flex-[1.2] py-2.5 rounded-xl text-[9px] font-black uppercase tracking-tighter transition-all flex items-center justify-center gap-1",
                      isHave 
                        ? "bg-emerald-500 text-white shadow-[0_8px_16px_-4px_rgba(16,185,129,0.3)]" 
                        : "bg-zinc-50 text-zinc-400 border border-zinc-100 hover:bg-zinc-100"
                    )}
                  >
                    {isHave && <CheckCircle2 className="w-3 h-3" />}
                    <span>{isHave ? '已入云卡包' : '我有'}</span>
                  </button>
                  <button 
                    onClick={() => onToggleWish(card.id)}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-tighter transition-all flex items-center justify-center gap-1",
                      isWish 
                        ? "bg-rose-500 text-white shadow-[0_8px_16px_-4px_rgba(244,63,94,0.3)]" 
                        : "bg-rose-50/50 text-rose-400 border border-rose-100/50 hover:bg-rose-50"
                    )}
                  >
                    {isWish && <Heart className="w-3 h-3 fill-current" />}
                    <span>{isWish ? '已许愿' : '想要'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Feedback Button */}
      <div className="pt-12 pb-8 flex justify-center">
        <button 
          onClick={() => setShowFeedback(true)}
          className="flex items-center gap-2 px-6 py-4 bg-zinc-900 text-white rounded-2xl shadow-xl active:scale-95 transition-all group"
        >
          <PlusCircle className="w-5 h-5 text-rose-400 group-hover:rotate-90 transition-transform duration-500" />
          <span className="text-xs font-black tracking-widest uppercase">发现缺卡？点此补全</span>
        </button>
      </div>

      <AnimatePresence>
        {showFeedback && (
          <FeedbackModal onClose={() => setShowFeedback(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

const TrendsPage = ({ 
  user,
  cards, 
  onToggleLike 
}: { 
  user: User,
  cards: Card[], 
  onToggleLike: (cardId: string) => void 
}) => {
  const [timeLeft, setTimeLeft] = useState("");
  const [isInvited, setIsInvited] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      // Calculate time until midnight Beijing Time (UTC+8)
      const utcNow = now.getTime() + (now.getTimezoneOffset() * 60000);
      const beijingNow = new Date(utcNow + (8 * 3600000));
      
      const beijingMidnight = new Date(beijingNow);
      beijingMidnight.setHours(24, 0, 0, 0);
      
      const diff = beijingMidnight.getTime() - beijingNow.getTime();
      
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      const formatted = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      setTimeLeft(formatted);
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  const displayMembers = useMemo(() => 
    [...cards].sort((a, b) => a.memberName.localeCompare(b.memberName))
  , [cards]);

  const getBeijingDate = (timestamp?: number) => {
    const date = timestamp ? new Date(timestamp) : new Date();
    return new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(date);
  };

  const isVotedToday = (cardId: string) => {
    return user.lastVotedId === cardId && 
           user.lastVoteTime && 
           getBeijingDate(user.lastVoteTime) === getBeijingDate();
  };

  const hasVotedToday = user.lastVoteTime && 
                        new Date(user.lastVoteTime).toDateString() === new Date().toDateString();

  const totalContribution = useMemo(() => 
    cards.reduce((sum, card) => sum + card.totalHeat, 0)
  , [cards]);

  if (displayMembers.length === 0) {
    return (
      <div className="pt-20 pb-32 px-6 flex flex-col items-center justify-center min-h-screen text-slate-500">
        <Heart className="w-12 h-12 mb-4 opacity-20" />
        <p>暂无成员数据</p>
      </div>
    );
  }

  return (
    <div className="pt-6 pb-24 px-5 space-y-6 bg-[#0F0F1A] min-h-screen text-white">
      {/* Header Title */}
      <div className="text-center space-y-2">
        <h1 className="font-headline text-3xl font-black tracking-tight text-white">CORTIS 成员表白趋势</h1>
        <div className="inline-flex items-center px-4 py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-full">
          <p className="text-rose-400 text-[11px] font-black tracking-widest uppercase">
            粉丝累计表白 {(totalContribution || 0).toLocaleString()} ❤️
          </p>
        </div>
        <div className="flex flex-col items-center pt-2 opacity-50">
          <p className="text-zinc-400 text-[10px] font-bold">每日可为心仪的成员点亮1颗爱心</p>
          <p className="text-zinc-400 text-[10px] font-bold">数据实时累计 · 纯粹心意展示</p>
        </div>
      </div>

      {/* Achievement Card */}
      <AchievementCard user={user} />

      {/* News Ticker Pill */}
      <div className="bg-white/5 border border-white/5 rounded-2xl py-3 px-6 flex items-center justify-center backdrop-blur-md">
        <p className="text-[10px] font-bold tracking-wider text-zinc-400">
          <span className="text-rose-400">User Xiaoqi</span> 刚刚为 <span className="text-white">MINA</span> 注入了爱心能量
        </p>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 gap-4">
        {displayMembers.map((card) => {
          const isVoted = isVotedToday(card.id);
          
          return (
            <div key={card.id} className="relative aspect-[16/9] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl group">
              <img src={card.image} alt={card.memberName} className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F1A] via-[#0F0F1A]/20 to-transparent" />
              
              <div className="absolute bottom-6 left-8 right-8 flex items-end justify-between">
                <div className="space-y-1">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                        <span className="text-white text-sm font-black tracking-tight">{(card.totalHeat || 0).toLocaleString()}</span>
                        <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
                      </div>
                      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">总表白数</span>
                    </div>
                    <div className="flex items-center gap-1.5 ml-1">
                      <span className="text-[10px] font-black text-rose-400 uppercase tracking-widest">今日新增</span>
                      <span className="text-[10px] font-black text-white bg-rose-500/20 px-1.5 py-0.5 rounded border border-rose-500/30">❤️ +{(card.todayHeat || 0).toLocaleString()}</span>
                    </div>
                  </div>
                  <h2 className="font-headline text-3xl font-black italic tracking-tighter text-white">{card.memberName}</h2>
                </div>

                <button 
                  onClick={() => onToggleLike(card.id)}
                  className={cn(
                    "px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2 font-black text-xs tracking-widest transition-all active:scale-95 shadow-xl",
                    isVoted
                      ? "bg-zinc-800/80 backdrop-blur-md text-zinc-500 cursor-not-allowed"
                      : "bg-gradient-to-r from-rose-400 to-rose-500 text-white shadow-rose-500/30"
                  )}
                >
                  <Heart className={cn("w-4 h-4", isVoted && "fill-current")} />
                  <span>{isVoted ? `已表白 (${timeLeft})` : "表白爱心"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Invite Button */}
      <div className="pt-4">
        <button 
          onClick={() => setIsInvited(true)}
          className={cn(
            "w-full py-5 rounded-[2.5rem] font-black text-sm tracking-widest flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl",
            isInvited 
              ? "bg-zinc-800 text-zinc-400" 
              : "bg-gradient-to-r from-rose-500 via-purple-500 to-blue-500 text-white"
          )}
        >
          <Share2 className="w-5 h-5" />
          <span>{isInvited ? "一起为TA表白🔥" : "邀请好友一起表白"}</span>
        </button>
      </div>
    </div>
  );
};

const UpgradeOverlay = ({ tierId, onClose }: { tierId: string, onClose: () => void }) => {
  const config = TIER_CONFIG[tierId as keyof typeof TIER_CONFIG];
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm px-6"
    >
      <div className="relative w-full max-w-sm text-center">
        {tierId === 'L1' && (
          <motion.div className="space-y-8">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 1.5, times: [0, 0.7, 1] }}
              className="w-32 h-32 mx-auto bg-green-500/20 rounded-full flex items-center justify-center"
            >
              <motion.span 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-6xl"
              >🌱</motion.span>
            </motion.div>
            <div className="space-y-2">
              <h2 className="text-green-400 text-3xl font-black italic">新星萌芽</h2>
              <p className="text-zinc-400 text-sm">恭喜解锁：初阶见习生</p>
            </div>
          </motion.div>
        )}

        {tierId === 'L2' && (
          <motion.div className="space-y-8">
            <div className="relative w-32 h-32 mx-auto">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: Math.cos(i * 30) * 200, y: Math.sin(i * 30) * 200, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.8 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
                </motion.div>
              ))}
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.8, type: 'spring' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Star className="w-20 h-20 text-pink-300 fill-current drop-shadow-[0_0_20px_rgba(249,168,212,0.8)]" />
              </motion.div>
            </div>
            <div className="space-y-2">
              <h2 className="text-pink-300 text-3xl font-black italic">星光汇聚</h2>
              <p className="text-zinc-400 text-sm">恭喜解锁：心动收集者</p>
            </div>
          </motion.div>
        )}

        {tierId === 'L3' && (
          <motion.div className="space-y-8">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="relative w-40 h-40 mx-auto bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl border-4 border-zinc-300 flex items-center justify-center shadow-2xl overflow-hidden"
            >
              <motion.div 
                animate={{ x: [-200, 200] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="absolute inset-0 w-1/2 bg-white/30 skew-x-12 blur-xl"
              />
              <Trophy className="w-20 h-20 text-white fill-current" />
            </motion.div>
            <div className="space-y-2">
              <h2 className="text-purple-400 text-3xl font-black italic">荣耀扫光</h2>
              <p className="text-zinc-400 text-sm">恭喜解锁：资深鉴赏家</p>
            </div>
          </motion.div>
        )}

        {tierId === 'L4' && (
          <motion.div className="space-y-8">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="relative w-40 h-40 mx-auto"
            >
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                <div className="text-8xl drop-shadow-[0_0_30px_rgba(251,191,36,0.5)]">👑</div>
              </motion.div>
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: -100, x: (Math.random() - 0.5) * 200, opacity: 0 }}
                  animate={{ y: 200, opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 2 + Math.random(), delay: Math.random() }}
                  className="absolute top-0 left-1/2 w-2 h-2 bg-yellow-400 rounded-sm"
                />
              ))}
            </motion.div>
            <div className="space-y-2">
              <h2 className="text-rose-400 text-3xl font-black italic">王权加冕</h2>
              <p className="text-zinc-400 text-sm">恭喜解锁：首席卡册主</p>
            </div>
          </motion.div>
        )}

        {tierId === 'L5' && (
          <motion.div className="space-y-8">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-48 h-48 mx-auto flex items-center justify-center"
            >
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full blur-3xl opacity-50"
              />
              <div className="text-9xl drop-shadow-[0_0_50px_rgba(6,182,212,0.8)]">💎</div>
            </motion.div>
            <div className="space-y-2">
              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 text-4xl font-black italic">棱镜觉醒</h2>
              <p className="text-zinc-400 text-sm">恭喜解锁：殿堂级卡神</p>
            </div>
          </motion.div>
        )}

        <button 
          onClick={onClose}
          className="mt-12 px-12 py-4 bg-white text-black font-black rounded-full tracking-widest active:scale-95 transition-all"
        >
          开启新篇章
        </button>
      </div>
    </motion.div>
  );
};

const ProfilePage = ({ 
  user, 
  cards,
  onShare,
  onToggleHave,
  onToggleWish,
  onNavigateToLibrary,
  onLogout
}: { 
  user: User, 
  cards: Card[],
  onShare: () => void,
  onToggleHave: (id: string) => void,
  onToggleWish: (id: string) => void,
  onNavigateToLibrary: () => void,
  onLogout: () => void
}) => {
  const totalCards = cards.length || 1;
  const progress = (user.haveList.length / totalCards) * 100;

  const config = TIER_CONFIG[getTierId(progress) as keyof typeof TIER_CONFIG];
  const [activeTab, setActiveTab] = useState<'Have' | 'Wish'>('Have');
  const [selectedMember, setSelectedMember] = useState<string>('全部');

  const members = useMemo(() => {
    const allMembers = Array.from(new Set(MOCK_CARDS.map(c => c.memberName)));
    return ['全部', ...allMembers];
  }, []);

  const displayCards = useMemo(() => {
    const list = activeTab === 'Have' ? user.haveList : user.wishList;
    let filtered = cards.filter(c => list.includes(c.id));
    if (selectedMember !== '全部') {
      filtered = filtered.filter(c => c.memberName === selectedMember);
    }
    return filtered;
  }, [activeTab, user.haveList, user.wishList, selectedMember, cards]);

  return (
    <div className={cn(
      "pt-6 pb-32 px-6 space-y-5 min-h-screen transition-colors duration-1000",
      config.id === 'L5' ? "bg-[#0F0F1A]" : "bg-surface"
    )}>
      <section className="flex items-center gap-4">
        <div className={cn(
          "w-14 h-14 rounded-full p-1 shadow-lg relative",
          config.id === 'L5' && "animate-pulse"
        )}>
          <div className={cn(
            "absolute inset-0 rounded-full blur-md opacity-50",
            config.id === 'L5' ? "bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400" : "bg-primary/20"
          )} />
          <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover rounded-full relative z-10 border-2 border-white/20" />
        </div>
        <div className="space-y-0.5">
          <h2 className={cn("text-xl font-black tracking-tight", config.id === 'L5' ? "text-white" : "text-zinc-900")}>
            {user.nickname}
          </h2>
          <p className={cn("text-[10px]", config.id === 'L5' ? "text-zinc-400" : "text-zinc-500")}>
            已收集 {user.haveList.length} 张珍贵卡面
          </p>
        </div>
      </section>

      {/* Achievement Card */}
      <AchievementCard user={user} />

      <div className={cn(
        "rounded-[2rem] p-4 border transition-all duration-500",
        config.bgClass
      )}>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl filter drop-shadow-md">{config.icon}</span>
          <h3 className={cn("font-headline font-black text-sm italic tracking-tight", config.textClass)}>
            【{config.name}】
          </h3>
        </div>
        
        <div className="space-y-1.5">
          <div className="flex justify-between items-end">
            <span className={cn("text-[8px] font-black uppercase tracking-widest", config.subTextClass)}>等级进度</span>
            <span className={cn("text-xs font-black italic", config.textClass)}>{progress.toFixed(0)}%</span>
          </div>
          <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden p-0.5 border border-zinc-200/50">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className={cn(
                "h-full rounded-full transition-all duration-1000", 
                progress > 0 ? config.progressClass : "bg-zinc-200"
              )} 
            />
          </div>
        </div>
        
        <div className="mt-2 flex items-center gap-2">
          <div className={cn("w-1 h-1 rounded-full animate-ping", config.progressClass)} />
          <p className={cn("text-[9px] font-bold", config.subTextClass)}>
            目标：{config.nextTier}
          </p>
        </div>
      </div>

      <div className="flex gap-2 bg-black/5 p-1 rounded-xl">
        <button 
          onClick={() => setActiveTab('Have')}
          className={cn(
            "flex-1 py-3 rounded-lg text-[10px] font-black tracking-widest transition-all flex flex-col items-center gap-0.5",
            activeTab === 'Have' 
              ? (config.id === 'L5' ? "bg-white text-black" : "bg-white text-rose-500 shadow-sm") 
              : "text-zinc-400"
          )}
        >
          <span>已拥有</span>
          <span className="text-[8px] opacity-60">已拥有：{user.haveList.length}张</span>
        </button>
        <button 
          onClick={() => setActiveTab('Wish')}
          className={cn(
            "flex-1 py-3 rounded-lg text-[10px] font-black tracking-widest transition-all flex flex-col items-center gap-0.5",
            activeTab === 'Wish' 
              ? (config.id === 'L5' ? "bg-white text-black" : "bg-white text-rose-500 shadow-sm") 
              : "text-zinc-400"
          )}
        >
          <span>心愿单</span>
          <span className="text-[8px] opacity-60">想要：{user.wishList.length}张</span>
        </button>
      </div>

      {/* Member Filter */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
        {members.map(member => (
          <button
            key={member}
            onClick={() => setSelectedMember(member)}
            className={cn(
              "px-4 py-1.5 rounded-full text-[10px] font-black whitespace-nowrap transition-all border",
              selectedMember === member
                ? (config.id === 'L5' ? "bg-white text-black border-white" : "bg-zinc-900 text-white border-zinc-900")
                : (config.id === 'L5' ? "bg-white/5 text-zinc-400 border-white/10" : "bg-white text-zinc-500 border-zinc-100")
            )}
          >
            {member}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {displayCards.length > 0 ? displayCards.map(card => (
          <div key={card.id} className={cn(
            "p-1.5 rounded-2xl shadow-sm space-y-2 transition-all group relative overflow-hidden",
            config.id === 'L5' ? "bg-white/5 border border-white/10" : "bg-white border border-zinc-100"
          )}>
            <div className="aspect-[3/4] rounded-xl overflow-hidden relative">
              <img src={card.image} alt={card.cardName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              
              {/* Remove Button */}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  if (activeTab === 'Have') {
                    onToggleHave(card.id);
                  } else {
                    onToggleWish(card.id);
                  }
                }}
                className="absolute top-1 right-1 w-6 h-6 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all active:scale-90 z-10"
              >
                <Trash2 className="w-3 h-3" />
              </button>

              {/* Collector Badge for L4+ */}
              {(config.id === 'L4' || config.id === 'L5') && activeTab === 'Have' && (
                <div className="absolute bottom-1 right-1 bg-yellow-400/90 backdrop-blur-sm p-1 rounded-md shadow-lg">
                  <Star className="w-2 h-2 text-black fill-current" />
                </div>
              )}
            </div>
            <div className="px-0.5 text-center pb-0.5">
              <p className={cn("text-[9px] font-black italic tracking-tighter leading-tight truncate", config.id === 'L5' ? "text-white" : "text-zinc-900")}>
                {card.memberName}
              </p>
              <p className="text-[7px] font-bold text-zinc-400 uppercase tracking-widest truncate">{card.cardName}</p>
            </div>
          </div>
        )) : (
          <div className="col-span-3 py-40 flex flex-col items-center justify-center space-y-6 opacity-80">
            <div className="relative">
              <div className="absolute inset-0 bg-rose-500/10 blur-2xl rounded-full" />
              <Layers className={cn("w-16 h-16 mx-auto relative z-10", config.id === 'L5' ? "text-white/40" : "text-zinc-200")} />
            </div>
            <div className="space-y-4 text-center">
              <p className={cn("text-sm font-black tracking-widest", config.id === 'L5' ? "text-white" : "text-zinc-900")}>
                还没有收藏任何卡片
              </p>
              <button 
                onClick={onNavigateToLibrary}
                className={cn(
                  "px-8 py-3 rounded-full text-[10px] font-black tracking-widest shadow-lg active:scale-95 transition-all",
                  config.id === 'L5' ? "bg-white text-black" : "bg-rose-500 text-white"
                )}
              >
                去图鉴看看
              </button>
            </div>
          </div>
        )}
      </div>

      <button 
        onClick={onShare}
        className={cn(
          "w-full py-5 rounded-[2rem] font-black text-sm tracking-widest flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl",
          config.id === 'L5' 
            ? "bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 text-white" 
            : "bg-zinc-900 text-white"
        )}
      >
        <Share2 className="w-5 h-5" />
        生成专属海报
      </button>

      <div className="pt-4 pb-4">
        <button 
          onClick={onLogout}
          className={cn(
            "w-full py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 border font-black tracking-widest text-xs",
            config.id === 'L5' 
              ? "bg-white/5 border-white/10 text-rose-400 hover:bg-white/10" 
              : "bg-white border-zinc-100 text-rose-500 hover:bg-zinc-50 shadow-sm"
          )}
        >
          <LogOut className="w-4 h-4" />
          退出当前账号
        </button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cortis_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          phoneNumber: parsed.phoneNumber || '13800138000',
          avatar: parsed.avatar || 'https://picsum.photos/seed/avatar/200/200',
          nickname: parsed.nickname || '表白小能手',
          tier: parsed.tier || 'Novice',
          haveList: parsed.haveList || [],
          wishList: parsed.wishList || [],
          likedCardIds: parsed.likedCardIds || [],
          likedAlbumIds: parsed.likedAlbumIds || [],
          lastVoteTime: parsed.lastVoteTime,
          lastVotedId: parsed.lastVotedId,
          totalLikes: parsed.totalLikes || 0,
          streakDays: parsed.streakDays || 0,
          totalDays: parsed.totalDays || 0,
          lastActionDate: parsed.lastActionDate
        };
      } catch (e) {
        console.error("Failed to parse saved user", e);
      }
    }
    return null;
  });
  const [activeTab, setActiveTab] = useState('home');
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [showPoster, setShowPoster] = useState(false);
  const [showVoteReminder, setShowVoteReminder] = useState(false);
  const [upgradeTier, setUpgradeTier] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [voteFeedback, setVoteFeedback] = useState<{ streak: number, isRestart: boolean } | null>(null);
  const [cards, setCards] = useState<Card[]>(MOCK_CARDS);
  const [albums, setAlbums] = useState<Album[]>(MOCK_ALBUMS);

  const totalCards = cards.length;
  const currentProgress = user ? (user.haveList.length / totalCards) * 100 : 0;

  useEffect(() => {
    if (!user) return;
    const currentTierId = getTierId(currentProgress);
    const savedTierId = localStorage.getItem('cortis_tier_id');
    
    if (savedTierId && savedTierId !== currentTierId) {
      // Check if it's an upgrade
      const tierOrder = ['L1', 'L2', 'L3', 'L4', 'L5'];
      if (tierOrder.indexOf(currentTierId) > tierOrder.indexOf(savedTierId)) {
        setUpgradeTier(currentTierId);
      }
    }
    localStorage.setItem('cortis_tier_id', currentTierId);
  }, [currentProgress, user]);

  // Mock persistence
  useEffect(() => {
    const savedCards = localStorage.getItem('cortis_cards');
    if (savedCards) {
      try {
        const parsedCards = JSON.parse(savedCards);
        if (Array.isArray(parsedCards) && parsedCards.length > 0) {
          // Ensure todayHeat exists for all cards
          const migratedCards = parsedCards.map(c => ({
            ...c,
            todayHeat: c.todayHeat || 0
          }));
          setCards(migratedCards);
        }
      } catch (e) {
        console.error("Failed to parse saved cards", e);
      }
    }

    const savedAlbums = localStorage.getItem('cortis_albums');
    if (savedAlbums) {
      const parsedAlbums = JSON.parse(savedAlbums);
      if (Array.isArray(parsedAlbums) && parsedAlbums.length > 0) {
        setAlbums(parsedAlbums);
      }
    }
  }, []);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cortis_user');
    localStorage.removeItem('cortis_tier_id');
    setActiveTab('home');
  };

  const handleLogin = (phone: string) => {
    const newUser: User = {
      phoneNumber: phone,
      avatar: 'https://picsum.photos/seed/user1/200/200',
      nickname: 'Minji Fan_01',
      tier: 'Novice',
      haveList: ['card-1', 'card-2'],
      wishList: ['card-3'],
      likedCardIds: [],
      likedAlbumIds: [],
      totalLikes: 0,
      streakDays: 0,
      totalDays: 0
    };
    setUser(newUser);
    localStorage.setItem('cortis_user', JSON.stringify(newUser));
  };

  const handleToggleHave = (id: string) => {
    if (!user) return;
    const isAdding = !user.haveList.includes(id);
    const newList = isAdding 
      ? [...user.haveList, id]
      : user.haveList.filter(i => i !== id);
    
    const updated = { ...user, haveList: newList };
    setUser(updated);
    localStorage.setItem('cortis_user', JSON.stringify(updated));
  };

  const handleToggleWish = (id: string) => {
    if (!user) return;
    const isAdding = !user.wishList.includes(id);
    const newList = isAdding 
      ? [...user.wishList, id]
      : user.wishList.filter(i => i !== id);
    
    const updatedUser = { ...user, wishList: newList };
    setUser(updatedUser);
    localStorage.setItem('cortis_user', JSON.stringify(updatedUser));

    // Sync Heat
    const updatedCards = cards.map(card => {
      if (card.id === id) {
        const diff = isAdding ? 1 : -1;
        return { 
          ...card, 
          wantedHeat: card.wantedHeat + diff,
          totalHeat: card.totalHeat + diff 
        };
      }
      return card;
    });
    setCards(updatedCards);
    localStorage.setItem('cortis_cards', JSON.stringify(updatedCards));
  };

  const handleToggleAlbumLike = (id: string) => {
    if (!user) return;
    const isAdding = !user.likedAlbumIds.includes(id);
    const newList = isAdding 
      ? [...user.likedAlbumIds, id]
      : user.likedAlbumIds.filter(i => i !== id);
    
    const updatedUser = { ...user, likedAlbumIds: newList };
    setUser(updatedUser);
    localStorage.setItem('cortis_user', JSON.stringify(updatedUser));

    // Sync Heat
    const updatedAlbums = albums.map(album => {
      if (album.id === id) {
        const diff = isAdding ? 1 : -1;
        return { 
          ...album, 
          globalHeat: album.globalHeat + diff
        };
      }
      return album;
    });
    setAlbums(updatedAlbums);
    localStorage.setItem('cortis_albums', JSON.stringify(updatedAlbums));
  };

  const handleToggleLike = (id: string) => {
    if (!user) return;
    const isAdding = !user.likedCardIds.includes(id);
    const newList = isAdding 
      ? [...user.likedCardIds, id]
      : user.likedCardIds.filter(i => i !== id);
    
    const updatedUser = { ...user, likedCardIds: newList };
    setUser(updatedUser);
    localStorage.setItem('cortis_user', JSON.stringify(updatedUser));

    // Sync Heat
    const updatedCards = cards.map(card => {
      if (card.id === id) {
        const diff = isAdding ? 1 : -1;
        return { 
          ...card, 
          wantedHeat: card.wantedHeat + diff,
          totalHeat: card.totalHeat + diff 
        };
      }
      return card;
    });
    setCards(updatedCards);
    localStorage.setItem('cortis_cards', JSON.stringify(updatedCards));
  };

  const handleConfessionVote = (id: string) => {
    if (!user) return;

    const getBeijingDate = (timestamp?: number) => {
      const date = timestamp ? new Date(timestamp) : new Date();
      return new Intl.DateTimeFormat('zh-CN', {
        timeZone: 'Asia/Shanghai',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(date);
    };

    const today = getBeijingDate();
    const yesterday = getBeijingDate(Date.now() - 86400000);
    const lastVoteDate = user.lastVoteTime ? getBeijingDate(user.lastVoteTime) : null;

    if (lastVoteDate === today) {
      setShowVoteReminder(true);
      return;
    }

    // Achievement Logic
    let newStreak = user.streakDays || 0;
    let newTotalDays = user.totalDays || 0;
    const lastAction = user.lastActionDate;

    if (lastAction === yesterday) {
      newStreak += 1;
      newTotalDays += 1;
    } else if (lastAction === today) {
      // Should not happen due to lastVoteDate check
    } else {
      newStreak = 1;
      newTotalDays += 1;
    }

    // New vote
    const newList = user.likedCardIds.includes(id) ? user.likedCardIds : [...user.likedCardIds, id];
    const updatedUser = { 
      ...user, 
      likedCardIds: newList, 
      lastVoteTime: Date.now(),
      lastVotedId: id,
      totalLikes: (user.totalLikes || 0) + 1,
      streakDays: newStreak,
      totalDays: newTotalDays,
      lastActionDate: today
    };
    setUser(updatedUser);
    localStorage.setItem('cortis_user', JSON.stringify(updatedUser));

    // Sync Heat
    const updatedCards = cards.map(card => {
      if (card.id === id) {
        return { 
          ...card, 
          totalHeat: card.totalHeat + 1,
          todayHeat: card.todayHeat + 1
        };
      }
      return card;
    });
    setCards(updatedCards);
    localStorage.setItem('cortis_cards', JSON.stringify(updatedCards));

    // Show feedback
    setVoteFeedback({
      streak: newStreak,
      isRestart: newStreak === 1 && user.streakDays > 0
    });
  };

  const getBeijingDate = (timestamp?: number) => {
    const date = timestamp ? new Date(timestamp) : new Date();
    return new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(date);
  };

  const today = getBeijingDate();
  const lastVoteDate = user?.lastVoteTime ? getBeijingDate(user.lastVoteTime) : null;
  const hasVotedToday = lastVoteDate === today;
  const votedMember = hasVotedToday ? cards.find(c => c.id === user?.lastVotedId)?.memberName : null;

  if (!user) return <LoginPage onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-surface pb-20">
      <header className={cn(
        // 🚀 核心修改：去掉了固定的 h-16，改为 pt-[55px] pb-3，并将对齐方式改为 items-end
        "sticky top-0 w-full z-50 backdrop-blur-xl flex justify-between items-end px-6 pt-[55px] pb-3 border-b transition-all duration-1000",
        getTierId(currentProgress) === 'L5' 
          ? "bg-gradient-to-r from-[#FFD700]/10 via-[#0F0F1A]/95 to-[#CD7F32]/10 border-white/10" 
          : "bg-[#0F0F1A]/90 border-white/5"
      )}>
        <div className="flex flex-col justify-center">
          <p className={cn(
            "text-[9px] font-black tracking-[0.15em] uppercase mb-0.5",
            getTierId(currentProgress) === 'L5' ? "text-rose-300/60" : "text-rose-400/80"
          )}>
            {hasVotedToday ? '今日已表白' : 'DAILY SUPPORT'}
          </p>
          <h2 className={cn(
            "text-[11px] font-black tracking-tight flex items-center gap-1.5",
            getTierId(currentProgress) === 'L5' ? "text-white" : "text-zinc-100"
          )}>
            {hasVotedToday ? (
              <>
                <Heart className="w-3 h-3 text-rose-500 fill-current animate-pulse" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-100 to-rose-300">
                  {votedMember}
                </span>
              </>
            ) : (
              <span className="opacity-90">今天还没为你担点爱心 ❤️</span>
            )}
          </h2>
        </div>
        
        <div className="flex items-center gap-3">
          <h1 className="font-headline font-black text-xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#C0C0C0] to-[#CD7F32]">
            CORTIS
          </h1>
          <div className={cn(
            "w-8 h-8 rounded-full overflow-hidden ring-2 transition-all duration-1000",
            getTierId(currentProgress) === 'L5' ? "ring-white shadow-[0_0_15px_rgba(255,255,255,0.3)]" : "ring-[#FFD700]/50"
          )}>
            <img src={user.avatar} alt="User" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'home' && (
            <HomePage 
              user={user}
              albums={albums}
              onSelectAlbum={setSelectedAlbum} 
              onToggleLike={handleToggleAlbumLike}
            />
          )}
          {activeTab === 'explore' && (
            <ExplorePage 
              user={user}
              cards={cards} 
              onToggleLike={handleToggleLike}
              onToggleHave={handleToggleHave}
              onToggleWish={handleToggleWish}
              onPreviewImage={setPreviewImage}
            />
          )}
          {activeTab === 'library' && (
            <LibraryPage 
              user={user} 
              cards={cards}
              onToggleHave={handleToggleHave} 
              onToggleWish={handleToggleWish} 
              onPreviewImage={setPreviewImage}
            />
          )}
          {activeTab === 'trends' && (
            <TrendsPage 
              user={user}
              cards={cards} 
              onToggleLike={handleConfessionVote} 
            />
          )}
          {activeTab === 'profile' && user && (
            <ProfilePage 
              user={user} 
              cards={cards}
              onShare={() => setShowPoster(true)} 
              onToggleHave={handleToggleHave}
              onToggleWish={handleToggleWish}
              onNavigateToLibrary={() => setActiveTab('library')}
              onLogout={handleLogout}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      <AnimatePresence>
        {selectedAlbum && (
          <AlbumDetailPage 
            album={albums.find(a => a.id === selectedAlbum.id) || selectedAlbum} 
            user={user}
            onBack={() => setSelectedAlbum(null)} 
            onToggleLike={handleToggleAlbumLike}
            onPreviewImage={setPreviewImage}
          />
        )}
        {showPoster && (
          <PosterPreview 
            user={user} 
            onBack={() => setShowPoster(false)} 
          />
        )}
        {previewImage && (
          <ImagePreviewModal 
            src={previewImage} 
            onClose={() => setPreviewImage(null)} 
          />
        )}
        {showVoteReminder && (
          <VoteReminderModal 
            onClose={() => setShowVoteReminder(false)} 
          />
        )}
        {upgradeTier && (
          <UpgradeOverlay 
            tierId={upgradeTier} 
            onClose={() => setUpgradeTier(null)} 
          />
        )}
        {voteFeedback && (
          <VoteFeedbackModal 
            streak={voteFeedback.streak}
            isRestart={voteFeedback.isRestart}
            onClose={() => setVoteFeedback(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
