import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  BookOpen, 
  ShieldCheck, 
  Scale, 
  Menu, 
  X, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Youtube,
  Settings,
  Plus,
  Trash2,
  Edit2,
  Save,
  LogOut,
  LogIn
} from "lucide-react";
import { Post, SiteSettings } from "./types";
import { fetchPosts, createPost, updatePost, deletePost, fetchSettings, updateSettings, submitContact, fetchContacts } from "./services/api";

// --- Components ---

const Navbar = ({ activeTab, setActiveTab, isAdmin, setIsAdmin }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { id: 'home', label: '홈' },
    { id: 'about', label: '소개' },
    { id: 'services', label: '사업안내' },
    { id: 'news', label: '소식' },
    { id: 'donation', label: '후원하기' },
    { id: 'contact', label: '문의' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Heart className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">마음지키미</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  activeTab === item.id ? 'text-primary' : 'text-gray-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            {isAdmin ? (
              <button 
                onClick={() => setActiveTab('admin')}
                className="flex items-center gap-1 px-4 py-2 bg-gray-100 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                <Settings className="w-4 h-4" /> 관리자
              </button>
            ) : (
              <button 
                onClick={() => setIsAdmin(true)} // Simple toggle for demo
                className="text-gray-400 hover:text-gray-600"
              >
                <LogIn className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-4 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 rounded-lg"
                >
                  {item.label}
                </button>
              ))}
              {isAdmin && (
                <button
                  onClick={() => {
                    setActiveTab('admin');
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-4 text-base font-medium text-primary hover:bg-pink-50 rounded-lg"
                >
                  관리자 대시보드
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onCtaClick }: any) => (
  <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-primary bg-pink-50 rounded-full uppercase">
            사단법인 마음지키미
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-8">
            당신의 소중한 마음,<br />
            <span className="text-primary">우리가 함께</span> 지킵니다.
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            자살예방, 그림책 심리상담, 생명존중 교육을 통해<br />
            모두가 행복한 세상을 만들어가는 따뜻한 동행입니다.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onCtaClick}
              className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary-dark transition-all shadow-lg shadow-pink-200 flex items-center gap-2"
            >
              상담 예약하기 <ChevronRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-full font-bold text-lg hover:bg-gray-50 transition-all">
              소개 영상 보기
            </button>
          </div>
        </motion.div>
      </div>
    </div>
    
    {/* Background Decorative Elements */}
    <div className="absolute top-0 right-0 w-1/2 h-full bg-pink-50/50 -z-0 rounded-l-[100px] hidden lg:block" />
    <motion.div 
      animate={{ 
        scale: [1, 1.1, 1],
        rotate: [0, 5, 0]
      }}
      transition={{ duration: 10, repeat: Infinity }}
      className="absolute top-40 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-0" 
    />
  </section>
);

const ServiceCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
  >
    <div className="w-14 h-14 bg-pink-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
      <Icon className="text-primary w-7 h-7 group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </motion.div>
);

const Services = () => (
  <section className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">주요 사업 안내</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">마음지키미는 생명의 소중함을 알리고 마음의 상처를 치유하기 위해 다양한 활동을 펼치고 있습니다.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <ServiceCard 
          icon={ShieldCheck} 
          title="자살예방 및 생명존중" 
          description="위기 상황에 처한 분들을 위한 긴급 상담 및 생명 존중 예방 교육을 실시합니다."
          delay={0.1}
        />
        <ServiceCard 
          icon={BookOpen} 
          title="그림책심리상담" 
          description="그림책을 매개로 내면의 상처를 들여다보고 치유하는 전문 심리 상담입니다."
          delay={0.2}
        />
        <ServiceCard 
          icon={Heart} 
          title="불안예방" 
          description="일상 속 불안을 다스리고 심리적 안정감을 찾을 수 있도록 돕는 예방 프로그램입니다."
          delay={0.3}
        />
        <ServiceCard 
          icon={Scale} 
          title="회복적생활교육" 
          description="갈등 해결과 평화로운 공동체 문화를 위한 회복적 생활 교육을 운영합니다."
          delay={0.4}
        />
      </div>
    </div>
  </section>
);

const NewsSection = ({ posts }: { posts: Post[] }) => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">최신 소식</h2>
          <p className="text-gray-600">마음지키미의 활동과 공지사항을 확인하세요.</p>
        </div>
        <button className="text-primary font-bold flex items-center gap-1 hover:underline">
          전체보기 <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.slice(0, 3).map((post, idx) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-gray-100">
              <img 
                src={post.image_url || `https://picsum.photos/seed/post${post.id}/800/500`} 
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">{post.category}</span>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
            <p className="text-gray-600 line-clamp-2 mb-4">{post.content}</p>
            <span className="text-sm text-gray-400">{new Date(post.created_at).toLocaleDateString('ko-KR')}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = ({ setActiveTab }: { setActiveTab: (tab: string) => void }) => (
  <footer className="bg-gray-900 text-white py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Heart className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">마음지키미</span>
          </div>
          <p className="text-gray-400 max-w-sm mb-8">
            사단법인 마음지키미는 생명존중 문화를 확산하고, 마음의 치유가 필요한 모든 분들과 함께합니다.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">바로가기</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('about'); }} className="hover:text-white transition-colors">협회소개</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('services'); }} className="hover:text-white transition-colors">사업안내</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('news'); }} className="hover:text-white transition-colors">공지사항</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('donation'); }} className="hover:text-white transition-colors">후원안내</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">고객지원</h4>
          <ul className="space-y-4 text-gray-400">
            <li>상담전화: 02-123-4567</li>
            <li>이메일: help@mindkeeper.org</li>
            <li>주소: 서울특별시 OO구 OO로 123</li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-gray-800 text-sm text-gray-500 flex flex-col md:flex-row justify-between gap-4">
        <p>© 2026 사단법인 마음지키미. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white">개인정보처리방침</a>
          <a href="#" className="hover:text-white">이용약관</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Admin Dashboard ---

const AdminDashboard = ({ posts, setPosts, settings, setSettings, onLogout }: any) => {
  const [editingPost, setEditingPost] = useState<Partial<Post> | null>(null);
  const [isEditingSettings, setIsEditingSettings] = useState(false);
  const [contacts, setContacts] = useState<any[]>([]);
  const [activeAdminTab, setActiveAdminTab] = useState('posts');

  useEffect(() => {
    const loadContacts = async () => {
      const data = await fetchContacts();
      setContacts(data);
    };
    if (activeAdminTab === 'contacts') loadContacts();
  }, [activeAdminTab]);

  const handleSavePost = async () => {
    if (!editingPost) return;
    if (editingPost.id) {
      await updatePost(editingPost.id, editingPost);
    } else {
      await createPost(editingPost);
    }
    const updatedPosts = await fetchPosts();
    setPosts(updatedPosts);
    setEditingPost(null);
  };

  const handleDeletePost = async (id: number) => {
    if (confirm("정말 삭제하시겠습니까?")) {
      await deletePost(id);
      setPosts(posts.filter((p: Post) => p.id !== id));
    }
  };

  const handleSaveSettings = async () => {
    await updateSettings(settings);
    setIsEditingSettings(false);
  };

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900">관리자 대시보드</h1>
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveAdminTab('posts')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${activeAdminTab === 'posts' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            게시글 관리
          </button>
          <button 
            onClick={() => setActiveAdminTab('contacts')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${activeAdminTab === 'contacts' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            문의 내역
          </button>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-5 h-5" /> 로그아웃
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-32">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" /> 사이트 설정
              </h2>
              <button 
                onClick={() => isEditingSettings ? handleSaveSettings() : setIsEditingSettings(true)}
                className="text-primary hover:underline font-medium"
              >
                {isEditingSettings ? <Save className="w-5 h-5" /> : <Edit2 className="w-5 h-5" />}
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">사이트 이름</label>
                {isEditingSettings ? (
                  <input 
                    type="text" 
                    value={settings.site_name} 
                    onChange={e => setSettings({...settings, site_name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{settings.site_name}</p>
                )}
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">포인트 컬러</label>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full" style={{ backgroundColor: settings.primary_color }} />
                  {isEditingSettings ? (
                    <input 
                      type="color" 
                      value={settings.primary_color} 
                      onChange={e => setSettings({...settings, primary_color: e.target.value})}
                      className="w-12 h-8 border-none p-0 bg-transparent cursor-pointer"
                    />
                  ) : (
                    <p className="text-gray-900 font-mono">{settings.primary_color}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-2">
          {activeAdminTab === 'posts' ? (
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">게시글 관리</h2>
                <button 
                  onClick={() => setEditingPost({ title: '', content: '', category: '공지사항', image_url: '' })}
                  className="bg-primary text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 hover:bg-primary-dark transition-colors"
                >
                  <Plus className="w-4 h-4" /> 새 글 작성
                </button>
              </div>

              {editingPost && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-200"
                >
                  <h3 className="font-bold mb-4">{editingPost.id ? '게시글 수정' : '새 게시글 작성'}</h3>
                  <div className="space-y-4">
                    <input 
                      placeholder="제목" 
                      value={editingPost.title} 
                      onChange={e => setEditingPost({...editingPost, title: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <select 
                      value={editingPost.category} 
                      onChange={e => setEditingPost({...editingPost, category: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option>공지사항</option>
                      <option>프로그램</option>
                      <option>캠페인</option>
                      <option>활동소식</option>
                    </select>
                    <textarea 
                      placeholder="내용" 
                      rows={4}
                      value={editingPost.content} 
                      onChange={e => setEditingPost({...editingPost, content: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <input 
                      placeholder="이미지 URL (선택사항)" 
                      value={editingPost.image_url} 
                      onChange={e => setEditingPost({...editingPost, image_url: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <div className="flex gap-2">
                      <button 
                        onClick={handleSavePost}
                        className="flex-1 bg-primary text-white py-2 rounded-xl font-bold hover:bg-primary-dark transition-colors"
                      >
                        저장하기
                      </button>
                      <button 
                        onClick={() => setEditingPost(null)}
                        className="px-6 py-2 bg-white border border-gray-200 rounded-xl font-bold hover:bg-gray-100 transition-colors"
                      >
                        취소
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="space-y-4">
                {posts.map((post: Post) => (
                  <div key={post.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden">
                        <img src={post.image_url || `https://picsum.photos/seed/post${post.id}/100/100`} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{post.title}</h4>
                        <p className="text-xs text-gray-400">{post.category} • {new Date(post.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setEditingPost(post)}
                        className="p-2 text-gray-400 hover:text-primary transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeletePost(post.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold mb-6">문의 내역</h2>
              <div className="space-y-4">
                {contacts.length === 0 ? (
                  <p className="text-center py-12 text-gray-400">접수된 문의가 없습니다.</p>
                ) : (
                  contacts.map((contact: any) => (
                    <div key={contact.id} className="p-6 border border-gray-100 rounded-2xl bg-gray-50">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-bold text-gray-900 text-lg">{contact.name}</h4>
                          <p className="text-sm text-primary font-medium">{contact.phone}</p>
                        </div>
                        <span className="text-xs text-gray-400">{new Date(contact.created_at).toLocaleString()}</span>
                      </div>
                      <p className="text-gray-600 whitespace-pre-wrap">{contact.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({
    site_name: '사단법인 마음지키미',
    primary_color: '#EC4899',
    bg_color: '#FDFCFB'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        const [postsData, settingsData] = await Promise.all([
          fetchPosts(),
          fetchSettings()
        ]);
        setPosts(postsData);
        if (settingsData.site_name) setSettings(settingsData);
      } catch (err) {
        console.error("Failed to load data", err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-stable-bg">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-12 h-12 bg-primary rounded-full flex items-center justify-center"
        >
          <Heart className="text-white w-6 h-6" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ '--color-primary': settings.primary_color } as any}>
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isAdmin={isAdmin} 
        setIsAdmin={setIsAdmin} 
      />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onCtaClick={() => setActiveTab('contact')} />
              <Services />
              <NewsSection posts={posts} />
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-32 pb-20 max-w-4xl mx-auto px-4"
            >
              <h1 className="text-4xl font-bold mb-8 text-center">인사말</h1>
              <div className="aspect-video rounded-3xl overflow-hidden mb-12 bg-gray-100">
                <img src="https://picsum.photos/seed/about/1200/800" alt="About" className="w-full h-full object-cover" />
              </div>
              <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                <p>안녕하십니까. 사단법인 마음지키미입니다.</p>
                <p>우리는 누구나 살아가며 마음의 감기를 앓을 수 있다는 것을 압니다. 하지만 그 감기가 깊어져 삶의 의욕을 잃고 극단적인 선택을 고민하는 이들이 우리 주변에 너무나 많습니다.</p>
                <p>마음지키미는 한 사람의 생명이 온 천하보다 귀하다는 믿음 아래, 자살 예방 활동과 생명 존중 교육, 그리고 그림책을 통한 심리 치유 활동을 활발히 전개하고 있습니다.</p>
                <p>혼자 고민하지 마세요. 우리가 당신의 곁에서 함께 걷겠습니다.</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Services />
              <div className="max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <BookOpen className="text-primary" /> 그림책심리상담
                  </h3>
                  <p className="text-gray-600 mb-6">그림책은 아이들만을 위한 것이 아닙니다. 성인들에게도 그림책은 잊고 있던 순수함과 내면의 목소리를 들려주는 훌륭한 도구입니다.</p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 개인 심리 상담 프로그램</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 집단 상담 워크숍</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 그림책 테라피 전문가 과정</li>
                  </ul>
                </div>
                <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <ShieldCheck className="text-primary" /> 자살예방 및 생명존중
                  </h3>
                  <p className="text-gray-600 mb-6">생명은 그 자체로 존엄하며 보호받아야 할 가치가 있습니다. 우리는 다양한 계층을 대상으로 생명의 소중함을 일깨우는 교육을 제공합니다.</p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 청소년 자살예방 게이트키퍼 양성</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 생명존중 문화 확산 캠페인</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 위기 가정 지원 및 상담</li>
                  </ul>
                </div>
                <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Heart className="text-primary" /> 불안예방 프로그램
                  </h3>
                  <p className="text-gray-600 mb-6">현대인들이 겪는 다양한 불안과 스트레스를 예방하고 관리하여 마음의 근육을 튼튼하게 키워줍니다.</p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 마음챙김 명상 클래스</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 스트레스 관리 워크숍</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 정서 조절 코칭</li>
                  </ul>
                </div>
                <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Scale className="text-primary" /> 회복적생활교육
                  </h3>
                  <p className="text-gray-600 mb-6">처벌보다는 회복을, 배제보다는 통합을 지향하며 평화로운 공동체 문화를 조성하는 교육을 진행합니다.</p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 학교 내 회복적 생활교육</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 갈등 조정 및 대화 모임</li>
                    <li className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-primary" /> 회복적 정의 전문가 양성</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'news' && (
            <motion.div
              key="news"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-32 pb-20 max-w-7xl mx-auto px-4"
            >
              <h1 className="text-4xl font-bold mb-12 text-center">활동 소식</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <div key={post.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="aspect-video bg-gray-100">
                      <img src={post.image_url || `https://picsum.photos/seed/post${post.id}/800/500`} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                      <span className="text-xs font-bold text-primary uppercase mb-2 block">{post.category}</span>
                      <h3 className="text-xl font-bold mb-3">{post.title}</h3>
                      <p className="text-gray-600 line-clamp-3 mb-4">{post.content}</p>
                      <div className="flex justify-between items-center text-sm text-gray-400">
                        <span>{new Date(post.created_at).toLocaleDateString()}</span>
                        <button className="text-primary font-medium hover:underline">더보기</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'donation' && (
            <motion.div
              key="donation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pt-32 pb-20 max-w-5xl mx-auto px-4"
            >
              <div className="text-center mb-16">
                <h1 className="text-4xl font-bold mb-4">후원 안내</h1>
                <p className="text-gray-600">여러분의 소중한 후원이 한 생명을 살리는 큰 힘이 됩니다.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                  <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center mb-6">
                    <Heart className="text-primary w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">정기 후원</h3>
                  <p className="text-gray-600 mb-6">매달 일정 금액을 후원하여 마음지키미의 지속적인 활동을 지원합니다.</p>
                  <button className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors">
                    정기 후원 신청하기
                  </button>
                </div>
                <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                  <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center mb-6">
                    <Plus className="text-primary w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">일시 후원</h3>
                  <p className="text-gray-600 mb-6">원하시는 때에 자유롭게 후원하여 생명 존중 활동에 동참하실 수 있습니다.</p>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-sm font-bold text-gray-400 uppercase mb-2">계좌 이체 안내</p>
                    <p className="text-gray-900 font-bold">신한은행 123-456-789012</p>
                    <p className="text-gray-600 text-sm">(예금주: 사단법인 마음지키미)</p>
                  </div>
                </div>
              </div>

              <div className="bg-pink-50 p-10 rounded-[40px] text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">후원금은 이렇게 사용됩니다</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                  <div className="p-4">
                    <div className="text-3xl font-bold text-primary mb-2">40%</div>
                    <p className="text-gray-700 font-medium">위기 상담 및<br/>긴급 지원</p>
                  </div>
                  <div className="p-4">
                    <div className="text-3xl font-bold text-primary mb-2">35%</div>
                    <p className="text-gray-700 font-medium">생명존중<br/>교육 프로그램</p>
                  </div>
                  <div className="p-4">
                    <div className="text-3xl font-bold text-primary mb-2">25%</div>
                    <p className="text-gray-700 font-medium">그림책 테라피<br/>교구 제작</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="pt-32 pb-20 max-w-4xl mx-auto px-4"
            >
              <div className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-xl">
                <h1 className="text-3xl font-bold mb-8 text-center">상담 및 문의</h1>
                <p className="text-center text-gray-600 mb-12">도움이 필요하신가요? 언제든 편하게 연락주세요.</p>
                <form className="space-y-6" onSubmit={async (e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const data = {
                    name: formData.get('name') as string,
                    phone: formData.get('phone') as string,
                    message: formData.get('message') as string,
                  };
                  try {
                    await submitContact(data);
                    alert("문의가 접수되었습니다. 곧 연락드리겠습니다.");
                    (e.target as HTMLFormElement).reset();
                  } catch (err) {
                    alert("문의 접수 중 오류가 발생했습니다.");
                  }
                }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">이름</label>
                      <input name="name" required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20" placeholder="성함을 입력해주세요" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">연락처</label>
                      <input name="phone" required type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20" placeholder="010-0000-0000" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">문의 내용</label>
                    <textarea name="message" required rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20" placeholder="문의하실 내용을 상세히 적어주세요"></textarea>
                  </div>
                  <button type="submit" className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary-dark transition-all shadow-lg shadow-pink-100">
                    문의 보내기
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {activeTab === 'admin' && isAdmin && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AdminDashboard 
                posts={posts} 
                setPosts={setPosts} 
                settings={settings} 
                setSettings={setSettings} 
                onLogout={() => {
                  setIsAdmin(false);
                  setActiveTab('home');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
