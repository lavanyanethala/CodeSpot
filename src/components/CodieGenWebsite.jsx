import React, { useState, useEffect } from 'react';
import {
  Code2,
  Terminal,
  Sparkles,
  Zap,
  Shield,
  Check,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Star,
  Users,
  Layers,
  Cpu,
  Bug,
  Globe,
  ExternalLink,
  X,
  Menu,
  ShoppingCart,
  Lock,
  Play,
  Copy,
  RefreshCw,
  GitBranch,
  Folder,
  FileCode,
  Search,
  MessageSquare,
  CheckCircle2,
  HelpCircle,
  Clock,
  ArrowUpRight,
  Wand2,
  Sliders,
  Laptop
} from 'lucide-react';

export default function CodieGenWebsite({ onOpenStudio, currentTheme, onToggleTheme }) {
  // Banner dismiss state
  const [showWebinarBanner, setShowWebinarBanner] = useState(true);

  // Navigation states
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'

  // Code editor simulation state in Hero
  const [activeTab, setActiveTab] = useState('bot.py');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const [copiedCode, setCopiedCode] = useState(false);
  const [codeVariant, setCodeVariant] = useState(0);

  // Pricing toggle (monthly vs yearly)
  const [billingCycle, setBillingCycle] = useState('yearly'); // 'monthly' | 'yearly'

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Interactive playground prompt state in Overview section
  const [selectedPromptIndex, setSelectedPromptIndex] = useState(0);

  // Team invite state in Overview section
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Alex Rivera', role: 'Staff Engineer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80', status: 'Active', commits: 142 },
    { id: 2, name: 'Sarah Chen', role: 'Frontend Lead', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&h=120&q=80', status: 'Pair-Coding', commits: 98 },
    { id: 3, name: 'Marcus Brody', role: 'DevOps Architect', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80', status: 'Reviewing', commits: 215 },
    { id: 4, name: 'Elena Rostova', role: 'ML Researcher', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80', status: 'Online', commits: 76 }
  ]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteSuccess, setInviteSuccess] = useState(false);

  // Automated audit state in Overview 3
  const [auditRunning, setAuditRunning] = useState(false);
  const [auditScore, setAuditScore] = useState(99.4);
  const [auditLogs, setAuditLogs] = useState([
    '✓ AST Parser: 0 syntax anomalies found',
    '✓ Memory leak checks: 0 leak paths detected',
    '✓ SQL Injection heuristics: 100% sanitized parameterized queries',
    '✓ Concurrency safety: Mutexes verified on async workers',
    '✓ Vulnerability scan complete: 0 CVEs found across 42 dependencies'
  ]);

  // Code snippets for hero interactive preview
  const codeSnippets = [
    `# Discord Bot AI Assistant - Powered by CodieGen
import discord
from discord.ext import commands
import asyncio
from codiegen import AICompletionClient

bot = commands.Bot(command_prefix="!", intents=discord.Intents.all())
ai_client = AICompletionClient(api_key="cg_live_99a8x...", model="codegen-v4")

@bot.event
async def on_ready():
    print(f"🤖 CodieGen Bot Online: {bot.user} (Latency: {round(bot.latency * 1000)}ms)")
    await bot.change_presence(activity=discord.Game(name="AI Code Assistance"))

@bot.command(name="generate")
async def generate_code(ctx, *, prompt: str):
    """Generates production-grade code with multi-turn context."""
    async with ctx.typing():
        response = await ai_client.generate(
            prompt=prompt,
            context={"repo": "discord-bot", "branch": "main"},
            max_tokens=512,
            temperature=0.2
        )
        embed = discord.Embed(
            title="⚡ CodieGen Solution",
            description=f"\`\`\`python\\n{response.code}\\n\`\`\`",
            color=0xE2F952
        )
        embed.set_footer(text=f"Confidence: {response.confidence * 100:.1f}% • Execution Validated")
        await ctx.send(embed=embed)

bot.run("DISCORD_TOKEN_SECRET")`,

    `// TypeScript High-Performance Microservice Handler
import { Request, Response } from 'express';
import { CodieGenEngine } from '@codiegen/sdk';
import { RedisCluster } from './cache';

const codegen = new CodieGenEngine({
  cluster: 'us-east-prod',
  telemetry: true,
  zeroDataRetention: true
});

export async function handleCodeRefactor(req: Request, res: Response) {
  const { sourceCode, targetFramework } = req.body;
  
  // 1. Check cached AST optimization plan
  const cachedPlan = await RedisCluster.get(\`ast:\${sourceCode.hash}\`);
  if (cachedPlan) return res.json(JSON.parse(cachedPlan));

  // 2. Synthesize idiomatic rewrite with CodieGen AI
  const transformed = await codegen.refactor({
    code: sourceCode,
    from: 'CommonJS',
    to: targetFramework || 'ESM-Strict',
    strictTyping: true,
    benchmarkLatency: true
  });

  return res.status(200).json({
    status: 'success',
    optimizedCode: transformed.code,
    astTokens: transformed.tokenCount,
    performanceGain: '+42% throughput'
  });
}`
  ];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeSnippets[codeVariant]);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setSimulationLogs(['Initializing CodieGen Virtual Sandbox...']);
    
    setTimeout(() => {
      setSimulationLogs(prev => [...prev, '⚡ Connecting to CodieGen Neural Mesh [us-east-1]...']);
    }, 400);

    setTimeout(() => {
      setSimulationLogs(prev => [...prev, '✓ Contextual AST analyzed: 18 files, 4,280 tokens']);
    }, 900);

    setTimeout(() => {
      setSimulationLogs(prev => [
        ...prev,
        '🤖 Bot connected to Discord gateway as @CodieGenBot#4901',
        '⚡ Code execution verified: 0 runtime errors • Latency: 11ms'
      ]);
      setIsSimulating(false);
    }, 1600);
  };

  const handleInviteTeammate = (e) => {
    e.preventDefault();
    if (!inviteEmail || !inviteEmail.includes('@')) return;
    const newMember = {
      id: Date.now(),
      name: inviteEmail.split('@')[0],
      role: 'Software Engineer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&h=120&q=80',
      status: 'Invited',
      commits: 0
    };
    setTeamMembers(prev => [newMember, ...prev]);
    setInviteEmail('');
    setInviteSuccess(true);
    setTimeout(() => setInviteSuccess(false), 3000);
  };

  const handleRunAudit = () => {
    setAuditRunning(true);
    setTimeout(() => {
      setAuditScore(99.8);
      setAuditRunning(false);
    }, 1200);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest('.dropdown-container')) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('click', handleOutsideClick);
    return () => window.removeEventListener('click', handleOutsideClick);
  }, []);

  // Preset prompts for interactive overview
  const playgroundPrompts = [
    {
      title: 'JWT Auth Middleware',
      category: 'Security & Auth',
      prompt: 'Write an asynchronous Express JWT authentication middleware with refresh token rotation and rate limiting.',
      code: `export const authenticateToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access token required' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET!) as UserPayload;
    req.user = decoded;
    
    // Validate session fingerprint in Redis
    const sessionValid = await redis.get(\`session:\${decoded.userId}\`);
    if (!sessionValid) throw new Error('Session invalidated');
    
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Token expired or invalid', retryWithRefresh: true });
  }
};`
    },
    {
      title: 'High-Concurrency Redis Queue',
      category: 'Data Structures',
      prompt: 'Create a distributed FIFO background task queue using Redis Streams and atomic consumer groups.',
      code: `export class DistributedStreamQueue {
  private client: Redis;
  private streamKey = 'tasks:stream:v1';
  private groupName = 'workers-pool-main';

  async publishTask(taskPayload: Record<string, unknown>): Promise<string> {
    const taskId = await this.client.xadd(
      this.streamKey,
      '*',
      'payload', JSON.stringify(taskPayload),
      'timestamp', Date.now().toString()
    );
    return taskId;
  }

  async consumeNext(workerId: string): Promise<QueueMessage | null> {
    const entries = await this.client.xreadgroup(
      'GROUP', this.groupName, workerId,
      'COUNT', 1, 'BLOCK', 2000,
      'STREAMS', this.streamKey, '>'
    );
    return this.parseStreamResponse(entries);
  }
}`
    },
    {
      title: 'Automated Vitest Suite',
      category: 'Testing & QA',
      prompt: 'Generate unit tests covering edge cases, network timeouts, and mock failures for payment checkout handler.',
      code: `describe('ProcessPaymentIntent() Unit Tests', () => {
  it('should successfully capture charges with idempotent key', async () => {
    const mockStripe = vi.spyOn(stripe.paymentIntents, 'create').mockResolvedValue({
      id: 'pi_test_123',
      status: 'succeeded'
    });

    const res = await processPaymentIntent({ amount: 4999, currency: 'usd' });
    expect(res.status).toBe('succeeded');
    expect(mockStripe).toHaveBeenCalledWith(expect.objectContaining({ amount: 4999 }));
  });

  it('should safely rollback ledger entry upon gateway network timeout', async () => {
    vi.spyOn(stripe.paymentIntents, 'create').mockRejectedValue(new Error('Gateway timeout'));
    await expect(processPaymentIntent({ amount: 4999, currency: 'usd' })).rejects.toThrow('Gateway timeout');
  });
});`
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: 'Mark Roberts',
      role: 'Senior Freelance Engineer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=140&h=140&q=80',
      rating: 5,
      quote: 'CodieGen has cut my project delivery time in half. The AI completions are eerily accurate and respect our coding conventions down to the exact TypeScript generics.'
    },
    {
      name: 'Jenny Walker',
      role: 'CEO & Founder, AsiaTech',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=140&h=140&q=80',
      rating: 5,
      quote: 'Our team onboarded to a new tech stack 3x faster than expected. CodieGen turns complex architectural documentation into instant, executable code.'
    },
    {
      name: 'Michael Walker',
      role: 'Lead Architect, RevUp',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=140&h=140&q=80',
      rating: 5,
      quote: 'The automated test generation and refactoring tools saved our team months of technical debt cleanup. It catches edge cases our senior reviewers missed.'
    },
    {
      name: 'Emily Davis',
      role: 'Fullstack Dev, Facelook',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=140&h=140&q=80',
      rating: 5,
      quote: 'I was skeptical of AI coding tools until I tried CodieGen. It doesn\'t just guess blindly—it understands the entire workspace tree with zero hallucinations.'
    },
    {
      name: 'Davis Thomson',
      role: 'Founder, AgencyX',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=140&h=140&q=80',
      rating: 5,
      quote: 'An indispensable asset for agency development. We produce high-fidelity functional prototypes for our enterprise clients in hours instead of weeks.'
    },
    {
      name: 'Jenny Lindqvist',
      role: 'Platform Engineer, HIL Global',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=140&h=140&q=80',
      rating: 5,
      quote: 'The security heuristics and zero data retention policy gave our compliance team peace of mind. We rolled out CodieGen to over 200 engineers in one click.'
    }
  ];

  // FAQ list
  const faqs = [
    {
      q: 'What is CodieGen and how does it supercharge development?',
      a: 'CodieGen is a next-generation AI coding platform that integrates directly into your workflow. It provides real-time intelligent code generation, multi-file architectural refactoring, automated unit test generation, and deep security audits without leaving your editor.'
    },
    {
      q: 'How does CodieGen guarantee privacy and security of my codebase?',
      a: 'We operate under a strict Zero Data Retention (ZDR) policy. Your code is never used to train public foundation models. We are SOC2 Type II, ISO 27001, and GDPR compliant, with enterprise self-hosted and private cloud VPC deployment options available.'
    },
    {
      q: 'Which programming languages, frameworks, and IDEs are supported?',
      a: 'CodieGen natively supports over 40+ programming languages including TypeScript, JavaScript, Python, Go, Rust, Java, C++, Ruby, PHP, and SQL. We offer first-class extensions for Visual Studio Code, JetBrains IDEs (IntelliJ, WebStorm, PyCharm), Neovim, and a headless CLI.'
    },
    {
      q: 'Can CodieGen understand full monorepos and multi-repo architectures?',
      a: 'Yes. Unlike simple snippet generators, CodieGen indexes your entire repository AST, package dependencies, internal design tokens, and database schemas to generate contextually accurate, non-hallucinated solutions.'
    },
    {
      q: 'What is the difference between the Hobby, Pro, and Enterprise plans?',
      a: 'The Hobby tier is free forever for personal projects with 1,000 monthly completions. Pro offers unlimited completions, advanced multi-file context, fast sub-15ms model latency, and private repo sync. Enterprise provides dedicated VPC instances, custom fine-tuning, and priority 24/7 SLA.'
    },
    {
      q: 'Can I cancel, upgrade, or change my subscription at any time?',
      a: 'Absolutely. You can upgrade, downgrade, or cancel your subscription at any time with a single click from your account dashboard. Upgrades take effect immediately with pro-rated billing.'
    }
  ];

  // Integrations data
  const integrations = [
    { name: 'VS Code', tag: 'IDE Extension', desc: '450k+ active installs with inline ghost text suggestions', connected: true },
    { name: 'JetBrains', tag: 'IDE Plugin', desc: 'Native support for IntelliJ, WebStorm, PyCharm & Rider', connected: true },
    { name: 'GitHub', tag: 'VCS & CI/CD', desc: 'Automated PR code reviews and test generation bots', connected: true },
    { name: 'GitLab', tag: 'DevOps Platform', desc: 'Merge request inline audits and security compliance gates', connected: false },
    { name: 'Docker', tag: 'Containers', desc: 'Dockerfile optimization and multi-stage build analyzer', connected: true },
    { name: 'Slack', tag: 'Collaboration', desc: 'Real-time build summaries, bug alerts and AI pair pings', connected: false },
    { name: 'Terminal CLI', tag: 'Developer Tooling', desc: 'Run headless audits and batch refactors from any shell', connected: true },
    { name: 'AWS & Cloud', tag: 'Cloud Infrastructure', desc: 'Serverless Lambda synthesizers & Terraform generator', connected: false }
  ];

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F8FAFC] font-['Ubuntu','Inter',sans-serif] selection:bg-[#E2F952] selection:text-[#08090A] relative overflow-x-hidden">

      {/* TOP ANNOUNCEMENT BANNER */}
      {showWebinarBanner && (
        <aside aria-label="Webinar announcement" className="relative z-50 bg-[#0E1117] border-b border-[#1E2433] px-4 py-2.5 text-xs sm:text-sm text-center flex items-center justify-center gap-2 text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#E2F952]/10 text-[#E2F952] font-medium text-[11px] border border-[#E2F952]/20">
            <Sparkles className="w-3 h-3" /> Live
          </span>
          <span>Exclusive Webinar: How Codegen Can Transform Your Workflow –</span>
          <a
            href="#register"
            onClick={(e) => { e.preventDefault(); setIsAuthModalOpen(true); }}
            className="text-[#E2F952] hover:text-[#EDFFA1] font-semibold underline underline-offset-2 transition-colors"
          >
            Register Now!
          </a>
          <button
            onClick={() => setShowWebinarBanner(false)}
            className="absolute right-3 p-1 rounded-md text-[#64748B] hover:text-white hover:bg-[#1E2433] transition-colors"
            title="Dismiss announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </aside>
      )}

      {/* STICKY MAIN NAVBAR */}
      <header className="sticky top-0 z-40 w-full bg-[#08090A]/85 backdrop-blur-md border-b border-[#1B202E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* LOGO */}
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-[#12151D] border border-[#232838] flex items-center justify-center text-[#E2F952] shadow-[0_0_15px_rgba(226,249,82,0.15)] group-hover:border-[#E2F952]/40 transition-all">
                <span className="font-mono font-bold text-lg tracking-tighter text-[#E2F952]">&lt;&gt;</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white flex items-center gap-1">
                Codie<span className="text-[#E2F952]">Gen</span>
              </span>
            </a>

            {/* DESKTOP NAVIGATION DROPDOWNS */}
            <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-[#94A3B8]">
              
              {/* Pages Dropdown */}
              <div className="relative dropdown-container">
                <button
                  onClick={() => setActiveDropdown(activeDropdown === 'pages' ? null : 'pages')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-white transition-colors ${activeDropdown === 'pages' ? 'text-white bg-[#12151D]' : ''}`}
                >
                  Pages <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'pages' ? 'rotate-180 text-[#E2F952]' : ''}`} />
                </button>
                {activeDropdown === 'pages' && (
                  <div className="absolute top-full left-0 mt-2 w-64 rounded-xl bg-[#0E1015] border border-[#232838] p-2 shadow-2xl z-50">
                    <a href="#hero" onClick={() => setActiveDropdown(null)} className="flex items-center justify-between p-2 rounded-lg hover:bg-[#161A24] text-white text-xs">
                      <span className="font-semibold">Home 1 (Default)</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#E2F952]/20 text-[#E2F952]">Active</span>
                    </a>
                    <a href="#features" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Features Showcase</a>
                    <a href="#overview" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Overview &amp; Teams</a>
                    <a href="#pricing" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Pricing &amp; Plans</a>
                    <a href="#testimonials" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Customer Reviews</a>
                    <a href="#faq" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">FAQ &amp; Knowledge Base</a>
                  </div>
                )}
              </div>

              {/* Feature Dropdown */}
              <div className="relative dropdown-container">
                <button
                  onClick={() => setActiveDropdown(activeDropdown === 'features' ? null : 'features')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-white transition-colors ${activeDropdown === 'features' ? 'text-white bg-[#12151D]' : ''}`}
                >
                  Feature <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'features' ? 'rotate-180 text-[#E2F952]' : ''}`} />
                </button>
                {activeDropdown === 'features' && (
                  <div className="absolute top-full left-0 mt-2 w-72 rounded-xl bg-[#0E1015] border border-[#232838] p-3 shadow-2xl z-50">
                    <div className="space-y-1">
                      <a href="#features" onClick={() => setActiveDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#161A24] transition-colors group">
                        <Zap className="w-4 h-4 text-[#E2F952] mt-0.5" />
                        <div>
                          <div className="text-white text-xs font-semibold group-hover:text-[#E2F952]">Neural Autocomplete</div>
                          <div className="text-[11px] text-[#64748B]">Sub-15ms multi-token prediction</div>
                        </div>
                      </a>
                      <a href="#features" onClick={() => setActiveDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#161A24] transition-colors group">
                        <Code2 className="w-4 h-4 text-[#38BDF8] mt-0.5" />
                        <div>
                          <div className="text-white text-xs font-semibold group-hover:text-[#38BDF8]">Prompt-to-Component</div>
                          <div className="text-[11px] text-[#64748B]">Natural language into tested code</div>
                        </div>
                      </a>
                      <a href="#features" onClick={() => setActiveDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#161A24] transition-colors group">
                        <Bug className="w-4 h-4 text-[#F43F5E] mt-0.5" />
                        <div>
                          <div className="text-white text-xs font-semibold group-hover:text-[#F43F5E]">Automated Hazard Shield</div>
                          <div className="text-[11px] text-[#64748B]">Zero CVEs and leak prevention</div>
                        </div>
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Pricing Link */}
              <a href="#pricing" className="px-3 py-2 rounded-lg hover:text-white transition-colors">Pricing</a>

              {/* Resources Dropdown */}
              <div className="relative dropdown-container">
                <button
                  onClick={() => setActiveDropdown(activeDropdown === 'resources' ? null : 'resources')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-white transition-colors ${activeDropdown === 'resources' ? 'text-white bg-[#12151D]' : ''}`}
                >
                  Resources <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'resources' ? 'rotate-180 text-[#E2F952]' : ''}`} />
                </button>
                {activeDropdown === 'resources' && (
                  <div className="absolute top-full left-0 mt-2 w-64 rounded-xl bg-[#0E1015] border border-[#232838] p-2 shadow-2xl z-50">
                    <a href="#integrations" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Documentation &amp; SDKs</a>
                    <a href="#integrations" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">IDE Extensions (VS Code / JetBrains)</a>
                    <a href="#faq" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Community Discord</a>
                    <a href="#faq" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Changelog &amp; v4.2 Release</a>
                  </div>
                )}
              </div>

              {/* Company Dropdown */}
              <div className="relative dropdown-container">
                <button
                  onClick={() => setActiveDropdown(activeDropdown === 'company' ? null : 'company')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-white transition-colors ${activeDropdown === 'company' ? 'text-white bg-[#12151D]' : ''}`}
                >
                  Company <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'company' ? 'rotate-180 text-[#E2F952]' : ''}`} />
                </button>
                {activeDropdown === 'company' && (
                  <div className="absolute top-full left-0 mt-2 w-56 rounded-xl bg-[#0E1015] border border-[#232838] p-2 shadow-2xl z-50">
                    <a href="#testimonials" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">About CodieGen</a>
                    <a href="#testimonials" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Careers (Hiring!)</a>
                    <a href="#testimonials" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Security &amp; Compliance</a>
                  </div>
                )}
              </div>

              {/* Use Case Dropdown */}
              <div className="relative dropdown-container">
                <button
                  onClick={() => setActiveDropdown(activeDropdown === 'usecase' ? null : 'usecase')}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg hover:text-white transition-colors ${activeDropdown === 'usecase' ? 'text-white bg-[#12151D]' : ''}`}
                >
                  Use Case <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'usecase' ? 'rotate-180 text-[#E2F952]' : ''}`} />
                </button>
                {activeDropdown === 'usecase' && (
                  <div className="absolute top-full left-0 mt-2 w-64 rounded-xl bg-[#0E1015] border border-[#232838] p-2 shadow-2xl z-50">
                    <a href="#overview" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Fullstack Teams</a>
                    <a href="#overview" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">High-Growth Startups</a>
                    <a href="#overview" onClick={() => setActiveDropdown(null)} className="block p-2 rounded-lg hover:bg-[#161A24] text-[#94A3B8] hover:text-white text-xs">Enterprise Security</a>
                  </div>
                )}
              </div>

            </nav>
          </div>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex items-center gap-3">
            
            {/* CART BUTTON */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#12151D] hover:bg-[#1B202E] border border-[#232838] text-xs font-medium text-white transition-all"
            >
              <ShoppingCart className="w-3.5 h-3.5 text-[#E2F952]" />
              <span>Cart</span>
              <span className="w-4 h-4 rounded-full bg-[#E2F952] text-[#08090A] text-[10px] font-bold flex items-center justify-center">0</span>
            </button>

            {/* LOG IN */}
            <button
              onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}
              className="hidden sm:inline-flex px-3.5 py-1.5 rounded-lg text-xs font-semibold text-[#94A3B8] hover:text-white transition-colors"
            >
              Log In
            </button>

            {/* SIGN UP / GET STARTED */}
            <button
              onClick={() => { setAuthMode('signup'); setIsAuthModalOpen(true); }}
              className="px-4 py-2 rounded-lg bg-white text-[#08090A] hover:bg-[#E2F952] hover:shadow-[0_0_20px_rgba(226,249,82,0.4)] text-xs font-bold transition-all transform active:scale-95"
            >
              Sign Up
            </button>

            {/* SWITCH TO PRACTICE STUDIO / APPLICATION WORKSPACE */}
            {onOpenStudio && (
              <button
                onClick={onOpenStudio}
                className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#161B26] hover:bg-[#1F2737] border border-[#E2F952]/40 text-[#E2F952] text-xs font-semibold transition-all shadow-[0_0_15px_rgba(226,249,82,0.1)]"
                title="Launch Practice Studio Workspace"
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Open Practice Studio</span>
              </button>
            )}

            {/* MOBILE MENU TRIGGER */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#12151D] border border-[#232838] text-white hover:text-[#E2F952] transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </header>

      {/* MOBILE SLIDE-OVER DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#08090A]/95 backdrop-blur-xl p-6 overflow-y-auto animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-6 border-b border-[#1E2433]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#12151D] border border-[#232838] flex items-center justify-center text-[#E2F952]">
                <span className="font-mono font-bold text-base">&lt;&gt;</span>
              </div>
              <span className="font-bold text-lg text-white">Codie<span className="text-[#E2F952]">Gen</span></span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-lg bg-[#141822] text-[#94A3B8] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 space-y-4 text-base font-medium">
            <a href="#hero" onClick={() => setIsMobileMenuOpen(false)} className="block text-white hover:text-[#E2F952]">Home</a>
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#94A3B8] hover:text-white">Features</a>
            <a href="#overview" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#94A3B8] hover:text-white">Teams &amp; Overview</a>
            <a href="#integrations" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#94A3B8] hover:text-white">Integrations</a>
            <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#94A3B8] hover:text-white">Pricing</a>
            <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#94A3B8] hover:text-white">Testimonials</a>
            <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="block text-[#94A3B8] hover:text-white">FAQ</a>
          </div>

          <div className="mt-auto pt-6 border-t border-[#1E2433] space-y-3">
            {onOpenStudio && (
              <button
                onClick={() => { setIsMobileMenuOpen(false); onOpenStudio(); }}
                className="w-full py-3 rounded-xl bg-[#161B26] border border-[#E2F952]/40 text-[#E2F952] text-sm font-semibold flex items-center justify-center gap-2"
              >
                <Laptop className="w-4 h-4" /> Open Practice Studio
              </button>
            )}
            <button
              onClick={() => { setIsMobileMenuOpen(false); setAuthMode('login'); setIsAuthModalOpen(true); }}
              className="w-full py-3 rounded-xl bg-[#141822] text-white text-sm font-semibold"
            >
              Log In
            </button>
            <button
              onClick={() => { setIsMobileMenuOpen(false); setAuthMode('signup'); setIsAuthModalOpen(true); }}
              className="w-full py-3 rounded-xl bg-white text-[#08090A] text-sm font-bold"
            >
              Sign Up Free
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          HERO SECTION (BANNER COMPONENT)
          ========================================================================= */}
      <section id="hero" className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-codegen-grid overflow-hidden">
        
        {/* Glow backdrop aura */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#E2F952]/10 blur-[130px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-[#38BDF8]/5 blur-[100px] pointer-events-none rounded-full" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          
          {/* BADGE */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#12151D] border border-[#282E40] shadow-sm mb-6 text-xs sm:text-sm font-medium text-[#E2F952] hover:border-[#E2F952]/40 transition-colors">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Code Generation for Faster, Smarter Development</span>
          </div>

          {/* MAIN HEADLINE */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl leading-[1.12] mb-6">
            Supercharge Your Coding Workflow with an{' '}
            <span className="text-[#E2F952] text-glow-accent inline-block">
              AI-Powered Code Assistant
            </span>
          </h1>

          {/* SUBTITLE */}
          <p className="text-base sm:text-lg md:text-xl text-[#94A3B8] max-w-2xl leading-relaxed mb-9">
            CodieGen accelerates your daily engineering cycle with deep contextual intelligence. 
            Automate boilerplate, diagnose runtime bugs instantly, and refactor architectures in seconds.
          </p>

          {/* CTA BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 w-full sm:w-auto">
            <button
              onClick={() => { setAuthMode('signup'); setIsAuthModalOpen(true); }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-[#08090A] hover:bg-[#E2F952] hover:shadow-[0_0_30px_rgba(226,249,82,0.4)] font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 active:scale-95"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#12151D] hover:bg-[#1B202D] border border-[#282E40] text-white hover:text-[#E2F952] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-all"
            >
              Learn More
            </a>
          </div>

          {/* INTERACTIVE IDE CODE EDITOR MOCKUP WINDOW */}
          <div className="w-full max-w-5xl rounded-2xl bg-[#0E1015] border border-[#232838] shadow-[0_20px_70px_-15px_rgba(0,0,0,0.85)] overflow-hidden text-left relative group">
            
            {/* Window Title Bar */}
            <div className="h-11 bg-[#141720] border-b border-[#232838] px-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
                <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                <div className="w-3 h-3 rounded-full bg-[#10B981]" />
                <span className="ml-3 text-xs font-mono text-[#64748B] flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#E2F952]" />
                  codegen-assistant — Discord Bot / bot.py
                </span>
              </div>

              {/* Action Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCodeVariant(prev => (prev === 0 ? 1 : 0))}
                  className="px-2.5 py-1 rounded bg-[#1B202E] hover:bg-[#252C3F] text-[11px] font-mono text-[#94A3B8] hover:text-[#E2F952] transition-colors flex items-center gap-1"
                  title="Switch between Python and TypeScript sample"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>{codeVariant === 0 ? 'Python' : 'TypeScript'}</span>
                </button>

                <button
                  onClick={handleCopyCode}
                  className="px-2.5 py-1 rounded bg-[#1B202E] hover:bg-[#252C3F] text-[11px] font-mono text-[#94A3B8] hover:text-white transition-colors flex items-center gap-1"
                >
                  {copiedCode ? <Check className="w-3 h-3 text-[#E2F952]" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCode ? 'Copied!' : 'Copy'}</span>
                </button>

                <button
                  onClick={handleRunSimulation}
                  disabled={isSimulating}
                  className="px-3 py-1 rounded bg-[#E2F952] hover:bg-[#EDFFA1] text-[#08090A] text-[11px] font-bold font-mono transition-all flex items-center gap-1"
                >
                  <Play className={`w-3 h-3 ${isSimulating ? 'animate-spin' : ''}`} />
                  <span>{isSimulating ? 'Executing...' : 'Run Simulation'}</span>
                </button>
              </div>
            </div>

            {/* Editor Workspace Split View */}
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px] font-mono text-xs">
              
              {/* Left Sidebar File Tree */}
              <div className="hidden md:block md:col-span-3 bg-[#0B0C10] border-r border-[#1B202E] p-3 text-[#94A3B8]">
                <div className="text-[10px] uppercase font-bold tracking-wider text-[#64748B] mb-3 px-2 flex items-center justify-between">
                  <span>Explorer</span>
                  <span className="text-[9px] px-1 rounded bg-[#1B202E] text-[#94A3B8]">Workspace</span>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 px-2 py-1 text-white font-medium">
                    <Folder className="w-3.5 h-3.5 text-[#E2F952]" />
                    <span>Discord Bot</span>
                  </div>
                  <div className="pl-4 space-y-1">
                    <div className="flex items-center gap-1.5 px-2 py-1 text-[#64748B]">
                      <Folder className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>cogs</span>
                    </div>
                    <div className="pl-3 space-y-0.5">
                      <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#161B26] text-[#E2F952] font-semibold">
                        <FileCode className="w-3.5 h-3.5" />
                        <span>bot.py</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-1 text-[#64748B] hover:text-white cursor-pointer">
                        <FileCode className="w-3.5 h-3.5" />
                        <span>handlers.py</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-1 text-[#64748B] hover:text-white cursor-pointer">
                        <FileCode className="w-3.5 h-3.5" />
                        <span>config.json</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#1B202E] px-2 space-y-2">
                  <div className="text-[10px] text-[#64748B] uppercase font-bold">Model Context</div>
                  <div className="p-2 rounded-lg bg-[#12151D] border border-[#232838] text-[11px] space-y-1 text-[#94A3B8]">
                    <div className="flex items-center justify-between">
                      <span>Branch:</span>
                      <span className="text-white font-mono">main</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Model:</span>
                      <span className="text-[#E2F952] font-bold">CodeGen-v4</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Latency:</span>
                      <span className="text-[#10B981]">11ms</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Code Editor View */}
              <div className="col-span-12 md:col-span-9 bg-[#0E1015] p-4 flex flex-col justify-between overflow-x-auto">
                <div className="leading-relaxed">
                  <pre className="text-[#94A3B8] font-mono text-xs whitespace-pre">
                    {codeSnippets[codeVariant].split('\n').map((line, idx) => (
                      <div key={idx} className="flex hover:bg-[#161A24] px-1 rounded transition-colors group">
                        <span className="w-8 select-none text-[#4B5563] text-right pr-4 font-mono group-hover:text-[#64748B]">{idx + 1}</span>
                        <span className="flex-1 text-[#F8FAFC]">
                          {line.includes('#') || line.includes('//') ? (
                            <span className="text-[#64748B] italic">{line}</span>
                          ) : line.includes('import') || line.includes('from') || line.includes('async') || line.includes('def') || line.includes('return') ? (
                            <span className="text-[#E2F952] font-medium">{line}</span>
                          ) : line.includes('@') ? (
                            <span className="text-[#F59E0B]">{line}</span>
                          ) : line.includes('"') || line.includes("'") ? (
                            <span className="text-[#38BDF8]">{line}</span>
                          ) : (
                            line
                          )}
                        </span>
                      </div>
                    ))}
                  </pre>
                </div>

                {/* Bottom Console Drawer */}
                <div className="mt-4 pt-3 border-t border-[#1F2433] text-[11px] font-mono">
                  <div className="flex items-center justify-between text-[#64748B] mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3 h-3 text-[#E2F952]" /> Virtual Output Console
                    </span>
                    <span className="text-[10px] text-[#10B981]">● Connected (Zero Leak Sandbox)</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#08090A] border border-[#1B202E] text-[#94A3B8] space-y-1">
                    {simulationLogs.length === 0 ? (
                      <div className="text-[#4B5563]">Click &quot;Run Simulation&quot; above to execute and verify this script live.</div>
                    ) : (
                      simulationLogs.map((log, i) => (
                        <div key={i} className="text-[#E2F952] font-mono">{log}</div>
                      ))
                    )}
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION LOGO (POWERING EXPERIENCE TICKER)
          ========================================================================= */}
      <section className="py-14 border-y border-[#181D2A] bg-[#0A0C10] overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 mb-8 text-center">
          <h2 className="text-xs uppercase tracking-widest font-bold text-[#64748B]">Powering Experiance</h2>
          <p className="text-sm text-[#94A3B8] mt-1">Trusted by 50,000+ developers at high-velocity tech teams worldwide</p>
        </div>

        {/* Continuous Marquee Ticker */}
        <div className="relative w-full overflow-hidden">
          <div className="animate-codegen-marquee flex items-center gap-16 py-2">
            {[
              'TechCorp AI', 'NexusScale', 'AlphaVertex', 'HyperDev', 'PulseCloud',
              'CloudScale', 'CodeSphere', 'CyberLogic', 'DataMesh', 'Vortex Labs',
              'TechCorp AI', 'NexusScale', 'AlphaVertex', 'HyperDev', 'PulseCloud',
              'CloudScale', 'CodeSphere', 'CyberLogic', 'DataMesh', 'Vortex Labs'
            ].map((company, index) => (
              <div
                key={index}
                className="flex items-center gap-2.5 text-[#64748B] hover:text-white font-mono font-bold text-sm tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer"
              >
                <div className="w-2 h-2 rounded-full bg-[#E2F952]" />
                <span>{company}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION BENEFITS (STREAMLINE YOUR WORKFLOW)
          ========================================================================= */}
      <section id="benefits" className="py-24 bg-[#08090A] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E2F952] font-bold">BENEFITS</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-3 mb-4">
              Streamline Your Workflow With Our AI Platform
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg">
              Eliminate mundane engineering bottlenecks. CodieGen integrates context-aware intelligence
              across your development stack so you can ship features faster with fewer regressions.
            </p>
          </div>

          {/* 3 Large Benefit Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Benefit Card 1 */}
            <div className="p-8 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#12151D] border border-[#232838] flex items-center justify-center text-[#E2F952] mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(226,249,82,0.15)]">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">10x Code Velocity</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                  Generate boilerplate, API routes, database queries, and frontend UI components in milliseconds using simple intent descriptions.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#08090A] border border-[#1E2433] text-xs font-mono text-[#E2F952]">
                <code>$ codiegen scaffold --api auth --strict</code>
                <div className="text-[#64748B] mt-1 text-[11px]">✓ Generated 6 tested files in 42ms</div>
              </div>
            </div>

            {/* Benefit Card 2 */}
            <div className="p-8 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#12151D] border border-[#232838] flex items-center justify-center text-[#38BDF8] mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(56,189,248,0.15)]">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Full-Context Awareness</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                  Unlike conventional LLMs, CodieGen indexes your entire repository schema, external APIs, and dependencies to prevent hallucinations.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#08090A] border border-[#1E2433] text-xs font-mono text-[#38BDF8]">
                <code>AST Indexed: 142 repos &amp; schemas</code>
                <div className="text-[#64748B] mt-1 text-[11px]">✓ 100% type-checked against project configs</div>
              </div>
            </div>

            {/* Benefit Card 3 */}
            <div className="p-8 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#12151D] border border-[#232838] flex items-center justify-center text-[#10B981] mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Automated Bug Shield</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                  Catch concurrency issues, unhandled null pointers, and OWASP Top 10 vulnerabilities right in your editor before you push code.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#08090A] border border-[#1E2433] text-xs font-mono text-[#10B981]">
                <code>Vulnerability Scan: 0 CVEs found</code>
                <div className="text-[#64748B] mt-1 text-[11px]">✓ Passed SOC2 &amp; OWASP Top 10 criteria</div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION FEATURES (ENGINEERED FOR MODERN TEAMS)
          ========================================================================= */}
      <section id="features" className="py-24 bg-[#0A0C10] border-y border-[#181D2A] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E2F952] font-bold">CORE CAPABILITIES</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-3 mb-4">
              Engineered for Modern Development
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg">
              Every tool and neural feature is handcrafted for maximum developer throughput and strict correctness.
            </p>
          </div>

          {/* 6 Bento Grid Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#141720] flex items-center justify-center text-[#E2F952] mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Predictive Autocomplete</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Sub-millisecond suggestions that anticipate entire multi-line routines with precise variable references and import handling.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#141720] flex items-center justify-center text-[#38BDF8] mb-4">
                <Wand2 className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Natural Language Refactoring</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Highlight any legacy code, describe your desired outcome in plain English, and watch it transform into idiomatic clean code.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#141720] flex items-center justify-center text-[#10B981] mb-4">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">1-Click Test Generation</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Generate 100% boundary-tested suites with Jest, Vitest, PyTest, or Go testing with mock factories and assertions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#141720] flex items-center justify-center text-[#F59E0B] mb-4">
                <GitBranch className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Multi-File Architecture Sync</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Propagate changes across your client, backend models, and database migrations in a single coordinated action.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#141720] flex items-center justify-center text-[#A855F7] mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Zero Data Retention</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Enterprise compliance built-in. Your IP stays strictly yours. Zero telemetry, zero model retraining on client repositories.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all">
              <div className="w-10 h-10 rounded-lg bg-[#141720] flex items-center justify-center text-[#EC4899] mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Live Team Pair-Coding</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Invite team members into shared virtual editing environments with synchronized AI prompts and code review threads.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION OVERVIEW 1 (INVITE YOUR TEAM)
          ========================================================================= */}
      <section id="overview" className="py-24 bg-[#08090A] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#E2F952] font-bold">COLLABORATION</span>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
                Invite Your Team and Build in Unison
              </h3>
              <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed mb-6">
                CodieGen transforms individual coding into an integrated team superpower. Share custom system prompts, 
                enforce organization-wide linting guidelines, and review AI solutions together.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-sm text-[#F8FAFC]">
                  <Check className="w-4 h-4 text-[#E2F952]" />
                  <span>Granular role-based access control (RBAC)</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#F8FAFC]">
                  <Check className="w-4 h-4 text-[#E2F952]" />
                  <span>Shared prompt libraries and coding convention rulesets</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#F8FAFC]">
                  <Check className="w-4 h-4 text-[#E2F952]" />
                  <span>Full audit logs and security telemetry</span>
                </div>
              </div>

              {/* Team Invite Form */}
              <form onSubmit={handleInviteTeammate} className="flex gap-2 max-w-md">
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@company.com"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#0E1015] border border-[#232838] text-white text-xs placeholder:text-[#64748B] focus:outline-none focus:border-[#E2F952]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#E2F952] text-[#08090A] font-bold text-xs hover:bg-[#EDFFA1] transition-all whitespace-nowrap"
                >
                  Invite Team
                </button>
              </form>
              {inviteSuccess && (
                <div className="text-xs text-[#E2F952] mt-2 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Team invitation sent successfully!
                </div>
              )}
            </div>

            {/* Right Interactive Team Widget */}
            <div className="lg:col-span-7 rounded-2xl bg-[#0E1015] border border-[#232838] p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-[#1E2433] mb-4">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#E2F952]" />
                  <span className="font-bold text-sm text-white">Active Engineering Workspace</span>
                </div>
                <span className="text-[11px] font-mono text-[#E2F952] px-2 py-0.5 rounded bg-[#E2F952]/10 border border-[#E2F952]/20">
                  {teamMembers.length} Members
                </span>
              </div>

              <div className="divide-y divide-[#1A202E]">
                {teamMembers.map((member) => (
                  <div key={member.id} className="py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={member.avatar} alt={member.name} className="w-9 h-9 rounded-full object-cover border border-[#232838]" />
                      <div>
                        <div className="text-xs font-semibold text-white">{member.name}</div>
                        <div className="text-[11px] text-[#64748B]">{member.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#161B26] text-[#94A3B8] border border-[#232838]">
                        {member.status}
                      </span>
                      <span className="text-xs font-mono text-[#E2F952]">{member.commits} commits</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION OVERVIEW 2 (INTERACTIVE CODE PLAYGROUND)
          ========================================================================= */}
      <section className="py-24 bg-[#0A0C10] border-t border-[#181D2A] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Prompt Selector */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-[#E2F952] font-bold">NEURAL PROMPT ENGINE</span>
              <h3 className="text-3xl sm:text-4xl font-bold text-white">
                Context-Aware Code Completion in Real Time
              </h3>
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                Choose a task below to test how CodieGen synthesizes robust, production-grade code on demand:
              </p>

              <div className="space-y-2 pt-2">
                {playgroundPrompts.map((p, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedPromptIndex(idx)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all ${selectedPromptIndex === idx ? 'bg-[#141824] border-[#E2F952] shadow-[0_0_15px_rgba(226,249,82,0.15)]' : 'bg-[#0E1015] border-[#232838] hover:border-[#384259]'}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-white">{p.title}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#1A202E] text-[#38BDF8]">{p.category}</span>
                    </div>
                    <p className="text-[11px] text-[#64748B] line-clamp-1">{p.prompt}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Live Code Output Window */}
            <div className="lg:col-span-7 rounded-2xl bg-[#0E1015] border border-[#232838] p-5 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#1E2433] mb-3 text-xs font-mono">
                <span className="text-[#94A3B8] flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#E2F952]" />
                  Generated by CodieGen Engine
                </span>
                <span className="text-[#10B981] font-semibold">100% Syntax Validated</span>
              </div>
              <pre className="p-4 rounded-xl bg-[#08090A] border border-[#1A202E] font-mono text-xs text-[#E2F952] overflow-x-auto leading-relaxed max-h-[380px]">
                <code>{playgroundPrompts[selectedPromptIndex].code}</code>
              </pre>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION OVERVIEW 3 (AUTOMATED AUDITING & HAZARD DETECTION)
          ========================================================================= */}
      <section className="py-24 bg-[#08090A] border-t border-[#181D2A] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#E2F952] font-bold">AUTOMATED DEFENSE</span>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
                Proactive Hazard Detection &amp; Linting
              </h3>
              <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed mb-6">
                CodieGen continuously analyzes your abstract syntax trees (AST) to preempt memory leaks, race conditions, 
                and insecure dependency patterns before deployment.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-[#0E1015] border border-[#232838]">
                  <div className="text-2xl font-bold text-[#E2F952] font-mono">{auditScore}%</div>
                  <div className="text-xs text-[#94A3B8] mt-1">Code Health Score</div>
                </div>
                <div className="p-4 rounded-xl bg-[#0E1015] border border-[#232838]">
                  <div className="text-2xl font-bold text-[#10B981] font-mono">0 CVEs</div>
                  <div className="text-xs text-[#94A3B8] mt-1">Vulnerabilities Detected</div>
                </div>
              </div>

              <button
                onClick={handleRunAudit}
                disabled={auditRunning}
                className="px-6 py-3 rounded-xl bg-[#141824] hover:bg-[#1D2335] border border-[#E2F952]/40 text-[#E2F952] font-bold text-xs flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(226,249,82,0.1)]"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${auditRunning ? 'animate-spin' : ''}`} />
                <span>{auditRunning ? 'Scanning AST...' : 'Run Automated Audit Scan'}</span>
              </button>
            </div>

            {/* Right Live Terminal Audit Logs */}
            <div className="lg:col-span-6 rounded-2xl bg-[#0E1015] border border-[#232838] p-5 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#1E2433] mb-3 text-xs font-mono">
                <span className="text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-[#10B981]" />
                  Security Heuristic Scanner
                </span>
                <span className="text-[11px] text-[#64748B]">v4.2.1 • Strict Mode</span>
              </div>

              <div className="p-4 rounded-xl bg-[#08090A] border border-[#1A202E] font-mono text-xs space-y-2 text-[#94A3B8]">
                {auditLogs.map((log, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span className="text-white">{log}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION INTEGRATION (SEAMLESS INTEGRATION FOR EFFORTLESS WORKFLOWS)
          ========================================================================= */}
      <section id="integrations" className="py-24 bg-[#0A0C10] border-t border-[#181D2A] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E2F952] font-bold">ECOSYSTEM</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-3 mb-4">
              Seamless Integration for Effortless Workflows
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg">
              CodieGen connects smoothly into the developer tools and platforms you already love and rely on every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrations.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-white group-hover:text-[#E2F952] transition-colors">{item.name}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${item.connected ? 'bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20' : 'bg-[#1E2433] text-[#64748B]'}`}>
                      {item.connected ? 'Active' : 'Available'}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-[#E2F952] mb-2">{item.tag}</div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{item.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1B202E] flex items-center justify-between text-xs text-[#64748B] group-hover:text-white transition-colors">
                  <span>Documentation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION HIGHLIGHT (STATS COUNTER)
          ========================================================================= */}
      <section className="py-20 bg-[#0E1015] border-y border-[#1E2433] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            <div className="p-4">
              <div className="text-4xl sm:text-5xl font-bold font-mono text-[#E2F952] mb-2 text-glow-accent">10x</div>
              <div className="text-sm font-semibold text-white">Velocity Multiplier</div>
              <div className="text-xs text-[#64748B] mt-1">Faster feature delivery</div>
            </div>

            <div className="p-4">
              <div className="text-4xl sm:text-5xl font-bold font-mono text-white mb-2">99.9%</div>
              <div className="text-sm font-semibold text-white">Syntax Validity</div>
              <div className="text-xs text-[#64748B] mt-1">Zero hallucinated imports</div>
            </div>

            <div className="p-4">
              <div className="text-4xl sm:text-5xl font-bold font-mono text-[#38BDF8] mb-2">50k+</div>
              <div className="text-sm font-semibold text-white">Active Developers</div>
              <div className="text-xs text-[#64748B] mt-1">Across 120+ countries</div>
            </div>

            <div className="p-4">
              <div className="text-4xl sm:text-5xl font-bold font-mono text-[#10B981] mb-2">&lt;15ms</div>
              <div className="text-sm font-semibold text-white">Inference Latency</div>
              <div className="text-xs text-[#64748B] mt-1">Global edge neural nodes</div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION TESTIMONIAL (CUSTOMER REVIEWS & SOCIAL PROOF)
          ========================================================================= */}
      <section id="testimonials" className="py-24 bg-[#08090A] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E2F952] font-bold">TESTIMONIALS</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-3 mb-4">
              Loved by Developers Worldwide
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg">
              Hear from engineers, architects, and founders shipping mission-critical code with CodieGen every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0E1015] border border-[#232838] hover:border-[#E2F952]/30 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#E2F952] mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#E2F952]" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#1A202E]">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-[#232838]" />
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#E2F952] transition-colors">{t.name}</div>
                    <div className="text-[11px] text-[#64748B]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION PRICING
          ========================================================================= */}
      <section id="pricing" className="py-24 bg-[#0A0C10] border-t border-[#181D2A] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E2F952] font-bold">TRANSPARENT PRICING</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-3 mb-4">
              Simple, Predictable Plans for Every Scale
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg mb-8">
              Start free, upgrade as your team expands. Zero hidden fees, cancel anytime.
            </p>

            {/* Monthly / Yearly Toggle */}
            <div className="inline-flex items-center p-1 rounded-xl bg-[#12151D] border border-[#232838]">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${billingCycle === 'monthly' ? 'bg-white text-[#08090A]' : 'text-[#94A3B8] hover:text-white'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${billingCycle === 'yearly' ? 'bg-[#E2F952] text-[#08090A]' : 'text-[#94A3B8] hover:text-white'}`}
              >
                <span>Yearly</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#08090A]/20 text-[#08090A] font-extrabold">Save 20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            
            {/* Free Tier */}
            <div className="p-8 rounded-2xl bg-[#0E1015] border border-[#232838] flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Starter Hobby</h3>
                <p className="text-xs text-[#64748B] mb-6">Perfect for individual developers and students.</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold text-white">$0</span>
                  <span className="text-xs text-[#64748B]">/ forever</span>
                </div>
                <div className="space-y-3 text-xs text-[#94A3B8] mb-8">
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> 1,000 AI completions / month</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> VS Code extension access</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Standard 50ms latency</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Community Discord support</div>
                </div>
              </div>
              <button
                onClick={() => { setAuthMode('signup'); setIsAuthModalOpen(true); }}
                className="w-full py-3 rounded-xl bg-[#141824] hover:bg-[#1D2335] text-white font-bold text-xs transition-colors"
              >
                Start Free
              </button>
            </div>

            {/* Pro Tier (Featured) */}
            <div className="p-8 rounded-2xl bg-[#12151D] border-2 border-[#E2F952] shadow-[0_0_40px_rgba(226,249,82,0.18)] flex flex-col justify-between relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#E2F952] text-[#08090A] text-[10px] font-extrabold tracking-wider uppercase">
                Most Popular
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Pro Developer</h3>
                <p className="text-xs text-[#94A3B8] mb-6">For engineers building professional products.</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold text-[#E2F952]">${billingCycle === 'yearly' ? '24' : '29'}</span>
                  <span className="text-xs text-[#64748B]">/ month</span>
                </div>
                <div className="space-y-3 text-xs text-[#F8FAFC] mb-8">
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Unlimited AI completions</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Multi-file repository context</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Sub-15ms edge inference</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> JetBrains &amp; VS Code plugins</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Automated test generation</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Priority 24/7 support</div>
                </div>
              </div>
              <button
                onClick={() => { setAuthMode('signup'); setIsAuthModalOpen(true); }}
                className="w-full py-3.5 rounded-xl bg-[#E2F952] text-[#08090A] hover:bg-[#EDFFA1] hover:shadow-[0_0_25px_rgba(226,249,82,0.5)] font-bold text-xs transition-all"
              >
                Upgrade to Pro
              </button>
            </div>

            {/* Enterprise Tier */}
            <div className="p-8 rounded-2xl bg-[#0E1015] border border-[#232838] flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Enterprise Team</h3>
                <p className="text-xs text-[#64748B] mb-6">For engineering organizations requiring custom compliance.</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-extrabold text-white">${billingCycle === 'yearly' ? '79' : '99'}</span>
                  <span className="text-xs text-[#64748B]">/ seat / mo</span>
                </div>
                <div className="space-y-3 text-xs text-[#94A3B8] mb-8">
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Everything in Pro plan</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Dedicated VPC / On-Premise</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Custom LLM fine-tuning on your docs</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> SOC2, HIPAA &amp; GDPR compliance</div>
                  <div className="flex items-center gap-2"><Check className="w-4 h-4 text-[#E2F952]" /> Dedicated Customer Success Manager</div>
                </div>
              </div>
              <button
                onClick={() => { setAuthMode('signup'); setIsAuthModalOpen(true); }}
                className="w-full py-3 rounded-xl bg-[#141824] hover:bg-[#1D2335] text-white font-bold text-xs transition-colors"
              >
                Contact Enterprise Sales
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION FAQ (FREQUENTLY ASKED QUESTIONS)
          ========================================================================= */}
      <section id="faq" className="py-24 bg-[#08090A] border-t border-[#181D2A] relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E2F952] font-bold">FAQS</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base">
              Everything you need to know about CodieGen features, billing, and security.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#0E1015] border border-[#232838] overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between text-white font-semibold text-sm sm:text-base hover:text-[#E2F952] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform ${openFaqIndex === idx ? 'rotate-180 text-[#E2F952]' : ''}`} />
                </button>
                {openFaqIndex === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#94A3B8] leading-relaxed border-t border-[#1A202E]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION HOME CTA (FINAL CALL TO ACTION)
          ========================================================================= */}
      <section className="py-20 bg-[#0A0C10] border-t border-[#181D2A] relative overflow-hidden">
        
        {/* Glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-[#E2F952]/10 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="p-10 sm:p-14 rounded-3xl bg-[#0E1015] border border-[#2A3144] shadow-2xl relative">
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Ready to Supercharge Your Coding Workflow?
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg max-w-2xl mx-auto mb-8">
              Join 50,000+ developers shipping higher-quality software in half the time. Start your 14-day free trial today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-6">
              <input
                type="email"
                placeholder="Enter your work email"
                className="w-full sm:flex-1 px-4 py-3 rounded-xl bg-[#08090A] border border-[#282E40] text-white text-sm placeholder:text-[#64748B] focus:outline-none focus:border-[#E2F952]"
              />
              <button
                onClick={() => { setAuthMode('signup'); setIsAuthModalOpen(true); }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#E2F952] text-[#08090A] hover:bg-[#EDFFA1] hover:shadow-[0_0_25px_rgba(226,249,82,0.4)] font-bold text-sm transition-all whitespace-nowrap"
              >
                Get Started Free
              </button>
            </div>

            <div className="flex items-center justify-center gap-6 text-xs text-[#64748B]">
              <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#E2F952]" /> No credit card required</span>
              <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#E2F952]" /> Instant setup</span>
              <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#E2F952]" /> 14-day free trial</span>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          FOOTER
          ========================================================================= */}
      <footer className="pt-16 pb-12 bg-[#060708] border-t border-[#161922] text-xs text-[#64748B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            
            {/* Col 1 Brand */}
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#12151D] border border-[#232838] flex items-center justify-center text-[#E2F952]">
                  <span className="font-mono font-bold text-base">&lt;&gt;</span>
                </div>
                <span className="font-bold text-lg text-white">Codie<span className="text-[#E2F952]">Gen</span></span>
              </div>
              <p className="text-xs text-[#94A3B8] max-w-sm leading-relaxed mb-6">
                Next-generation AI coding assistant built for developers who demand speed, context-awareness, and zero hallucinations.
              </p>
              <div className="flex items-center gap-3 text-[#94A3B8]">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#0E1015] hover:text-[#E2F952] border border-[#1E2433] transition-colors" title="GitHub">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#0E1015] hover:text-[#E2F952] border border-[#1E2433] transition-colors" title="X (Twitter)">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="https://discord.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#0E1015] hover:text-[#E2F952] border border-[#1E2433] transition-colors" title="Discord">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#0E1015] hover:text-[#E2F952] border border-[#1E2433] transition-colors" title="LinkedIn">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              </div>
            </div>

            {/* Col 2 Product */}
            <div>
              <div className="font-bold text-white text-xs uppercase tracking-wider mb-4">Product</div>
              <div className="space-y-2.5">
                <a href="#features" className="block hover:text-white transition-colors">AI Autocomplete</a>
                <a href="#overview" className="block hover:text-white transition-colors">Team Workspaces</a>
                <a href="#integrations" className="block hover:text-white transition-colors">IDE Extensions</a>
                <a href="#pricing" className="block hover:text-white transition-colors">Pricing &amp; Plans</a>
                <a href="#hero" className="block hover:text-white transition-colors">Changelog v4.2</a>
              </div>
            </div>

            {/* Col 3 Resources */}
            <div>
              <div className="font-bold text-white text-xs uppercase tracking-wider mb-4">Resources</div>
              <div className="space-y-2.5">
                <a href="#integrations" className="block hover:text-white transition-colors">Documentation</a>
                <a href="#integrations" className="block hover:text-white transition-colors">API Reference</a>
                <a href="#faq" className="block hover:text-white transition-colors">Community Discord</a>
                <a href="#hero" className="block hover:text-white transition-colors">Webinars</a>
                <a href="#faq" className="block hover:text-white transition-colors">Security Whitepaper</a>
              </div>
            </div>

            {/* Col 4 Company */}
            <div>
              <div className="font-bold text-white text-xs uppercase tracking-wider mb-4">Company</div>
              <div className="space-y-2.5">
                <a href="#testimonials" className="block hover:text-white transition-colors">About Us</a>
                <a href="#testimonials" className="block hover:text-white transition-colors">Careers (Hiring!)</a>
                <a href="#testimonials" className="block hover:text-white transition-colors">Customer Stories</a>
                <a href="#faq" className="block hover:text-white transition-colors">Privacy Policy</a>
                <a href="#faq" className="block hover:text-white transition-colors">Terms of Service</a>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-[#161922] flex flex-col sm:flex-row items-center justify-between gap-4 text-[#64748B]">
            <div>© {new Date().getFullYear()} CodieGen Inc. Replicated faithfully from Webflow Template.</div>
            <div className="flex items-center gap-6">
              <a href="#privacy" className="hover:text-white transition-colors">Privacy</a>
              <a href="#terms" className="hover:text-white transition-colors">Terms</a>
              <a href="#cookies" className="hover:text-white transition-colors">Cookie Preferences</a>
              {onOpenStudio && (
                <button
                  onClick={onOpenStudio}
                  className="text-[#E2F952] hover:underline font-mono"
                >
                  ⚡ Open Practice Studio
                </button>
              )}
            </div>
          </div>

        </div>
      </footer>

      {/* =========================================================================
          CART MODAL (WEBFLOW ECOMMERCE SIMULATION)
          ========================================================================= */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-md rounded-2xl bg-[#0E1015] border border-[#232838] p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-[#1E2433] mb-4">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <ShoppingCart className="w-4 h-4 text-[#E2F952]" />
                <span>Your Cart</span>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-1 rounded text-[#64748B] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-12 text-center text-[#94A3B8]">
              <ShoppingCart className="w-12 h-12 mx-auto text-[#232838] mb-3" />
              <div className="font-semibold text-white text-sm mb-1">Your cart is currently empty</div>
              <p className="text-xs text-[#64748B] max-w-xs mx-auto">
                Explore our Pro Developer licenses and team seats on the pricing table.
              </p>
              <button
                onClick={() => { setIsCartOpen(false); window.location.hash = '#pricing'; }}
                className="mt-6 px-6 py-2.5 rounded-xl bg-[#E2F952] text-[#08090A] font-bold text-xs hover:bg-[#EDFFA1]"
              >
                Browse Plans
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          AUTH MODAL (LOGIN / SIGN UP SIMULATION)
          ========================================================================= */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="w-full max-w-md rounded-2xl bg-[#0E1015] border border-[#232838] p-6 sm:p-8 shadow-2xl relative">
            
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-5 right-5 p-1 rounded text-[#64748B] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-[#12151D] border border-[#232838] flex items-center justify-center text-[#E2F952]">
                <span className="font-mono font-bold text-base">&lt;&gt;</span>
              </div>
              <span className="font-bold text-lg text-white">Codie<span className="text-[#E2F952]">Gen</span></span>
            </div>

            <div className="flex gap-2 p-1 rounded-xl bg-[#08090A] border border-[#1E2433] mb-6">
              <button
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${authMode === 'login' ? 'bg-[#161B26] text-white shadow' : 'text-[#64748B] hover:text-white'}`}
              >
                Log In
              </button>
              <button
                onClick={() => setAuthMode('signup')}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${authMode === 'signup' ? 'bg-[#E2F952] text-[#08090A] shadow' : 'text-[#64748B] hover:text-white'}`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setIsAuthModalOpen(false); if (onOpenStudio) onOpenStudio(); }} className="space-y-4">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-[11px] font-medium text-[#94A3B8] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Developer"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#08090A] border border-[#232838] text-white text-xs placeholder:text-[#64748B] focus:outline-none focus:border-[#E2F952]"
                  />
                </div>
              )}
              <div>
                <label className="block text-[11px] font-medium text-[#94A3B8] mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  placeholder="jane@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#08090A] border border-[#232838] text-white text-xs placeholder:text-[#64748B] focus:outline-none focus:border-[#E2F952]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#94A3B8] mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#08090A] border border-[#232838] text-white text-xs placeholder:text-[#64748B] focus:outline-none focus:border-[#E2F952]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#E2F952] text-[#08090A] hover:bg-[#EDFFA1] font-bold text-xs transition-all shadow-[0_0_20px_rgba(226,249,82,0.3)] mt-2"
              >
                {authMode === 'login' ? 'Sign In to Workspace' : 'Create Free Account & Launch Studio'}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-[#1E2433] text-center text-[11px] text-[#64748B]">
              By continuing you agree to CodieGen&apos;s Terms of Service and Privacy Policy.
            </div>

          </div>
        </div>
      )}

      {/* FLOATING ACTION PILL: JUMP TO STUDIO ANYTIME */}
      {onOpenStudio && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={onOpenStudio}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#12151D] hover:bg-[#1B202D] border border-[#E2F952] text-[#E2F952] text-xs font-bold shadow-[0_4px_25px_rgba(0,0,0,0.7)] hover:shadow-[0_0_20px_rgba(226,249,82,0.3)] transition-all transform hover:-translate-y-1"
          >
            <Laptop className="w-4 h-4 text-[#E2F952]" />
            <span>Switch to Practice Studio</span>
          </button>
        </div>
      )}

    </div>
  );
}
