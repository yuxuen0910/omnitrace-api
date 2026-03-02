"use client";

import { useState } from 'react';

export default function OmniTraceLanding() {
    const [demoState, setDemoState] = useState('idle'); // idle, loading, complete

    const handleScan = () => {
        setDemoState('loading');
        setTimeout(() => {
            setDemoState('complete');
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-black text-slate-300 font-sans overflow-hidden selection:bg-emerald-500/30 selection:text-emerald-200">
            {/* Background Animated Grid / Aurora */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-black to-black"></div>
                <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-emerald-500/10 to-transparent opacity-50 blur-[100px]"></div>
                {/* Animated grid lines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
                {/* Node connections SVG */}
                <svg className="absolute top-[10%] left-[20%] w-[60%] h-[40%] text-emerald-500/10 animate-pulse" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="20" y1="20" x2="80" y2="80" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="80" y1="20" x2="20" y2="80" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" />
                    <circle cx="20" cy="20" r="1" fill="currentColor" className="animate-ping" />
                    <circle cx="80" cy="80" r="1.5" fill="currentColor" />
                    <circle cx="80" cy="20" r="1" fill="currentColor" />
                    <circle cx="20" cy="80" r="2" fill="currentColor" className="animate-pulse" />
                    <circle cx="50" cy="50" r="2.5" fill="#10b981" className="shadow-[0_0_15px_#10b981]" />
                </svg>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24">
                {/* 1. Hero Section */}
                <div className="text-center max-w-4xl mx-auto mb-32">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        下一代多跳图谱反欺诈系统
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-emerald-500/50 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
                        一行代码，让东南亚<br className="hidden md:block" />黑灰产无处遁形。
                    </h1>
                    <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                        OmniTrace 结合物理级底层设备探针与多跳图数据库，专为本地企业打造的下一代秒级防御网络。
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-500">
                        <button className="relative group px-8 py-4 bg-emerald-500 text-black font-semibold rounded-lg overflow-hidden transition-all hover:scale-105 shadow-[0_0_40px_-10px_#10b981]">
                            <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-500 -skew-x-12 -ml-4 w-1/2"></div>
                            获取免费 API Key
                        </button>
                        <button className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white font-semibold rounded-lg border border-slate-700 transition-all hover:border-slate-500">
                            阅读开发者文档
                        </button>
                    </div>
                </div>

                {/* 2. Live Demo Section */}
                <div className="max-w-3xl mx-auto mb-32 relative animate-in fade-in zoom-in-95 duration-1000 delay-700">
                    <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-2xl blur opacity-20 animate-pulse"></div>
                    <div className="relative bg-black/40 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
                        <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-800">
                            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                模拟毫秒级拦截探测
                            </h3>
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                                <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                                <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <input
                                type="text"
                                disabled
                                value="test-hacker"
                                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-300 focus:outline-none focus:border-emerald-500 font-mono tracking-wider"
                            />
                            <button
                                onClick={handleScan}
                                disabled={demoState === 'loading'}
                                className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-lg transition-colors flex items-center justify-center min-w-[140px]"
                            >
                                {demoState === 'loading' ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        查询中...
                                    </span>
                                ) : '扫描网络'}
                            </button>
                        </div>

                        {demoState !== 'idle' && (
                            <div className="space-y-4">
                                {demoState === 'complete' && (
                                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                                        <span className="text-red-500 mt-0.5">⚠️</span>
                                        <div>
                                            <h4 className="text-red-400 font-semibold mb-1">高危拦截警告</h4>
                                            <p className="text-red-400/80 text-sm">此实体与多个已知黑产节点存在深度图谱关联。</p>
                                        </div>
                                    </div>
                                )}

                                <div className="bg-[#0D0D11] border border-slate-800 rounded-lg p-4 font-mono text-sm overflow-x-auto relative">
                                    {demoState === 'loading' ? (
                                        <div className="text-emerald-500/50 animate-pulse py-8 text-center">正在穿透图谱层级... fetching node data...</div>
                                    ) : (
                                        <pre className="text-slate-300 animate-in fade-in duration-500">
                                            <code>
                                                {`{
  "traceId": "ot_req_9982fec31a",
  "status": `}<span className="text-red-400">"REJECTED"</span>{`,
  "reason": `}<span className="text-red-400">"FRAUD_RING_DETECTED"</span>{`,
  "riskScore": 98.5,
  "graphSignals": [
    "shared_device_fingerprint",
    "ip_proxy_pool_match",
    "3rd_degree_fraud_connection"
  ],
  "latencyTime": "42ms"
}`}
                                            </code>
                                        </pre>
                                    )}
                                    {demoState === 'complete' && (
                                        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                                            <svg className="w-24 h-24 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* 3. Features Section */}
                <div className="grid md:grid-cols-3 gap-6 mb-32">
                    {/* Feature 1 */}
                    <div className="group bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 hover:border-emerald-500/30 hover:shadow-[0_10px_30px_-15px_rgba(16,185,129,0.3)] animate-in fade-in slide-in-from-bottom-8 duration-700">
                        <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                            🛡️
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">物理级探针</h3>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            超越传统 IP/Cookie 的局限，直接提取浏览器与移动端底层的硬件指纹序列，无视常规抹机与伪装手段。
                        </p>
                    </div>
                    {/* Feature 2 */}
                    <div className="group bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 hover:border-cyan-500/30 hover:shadow-[0_10px_30px_-15px_rgba(6,182,212,0.3)] relative overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
                        {/* Network background graphic for multi-hop */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.1),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform relative z-10">
                            🕸️
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 relative z-10">多跳图谱追踪</h3>
                        <p className="text-slate-400 leading-relaxed text-sm relative z-10">
                            基于 Neo4j 毫秒级图数据库，穿透表面隔离，精准识别共用 WiFi、同一紧急联系人等深度隐蔽的黑产团伙关联。
                        </p>
                    </div>
                    {/* Feature 3 */}
                    <div className="group bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 hover:border-purple-500/30 hover:shadow-[0_10px_30px_-15px_rgba(168,85,247,0.3)] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                        <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                            ⚡
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">边缘拦截</h3>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            防御网络直接部署于云原生 Serverless 边缘节点，确保验证与拦截指令平均响应低于 50ms，不影响正常用户交易转化。
                        </p>
                    </div>
                </div>

                {/* 4. Dev Code Section */}
                <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-white mb-4">极简的开发者体验</h2>
                        <p className="text-slate-400">只需几行代码，即可在您的现有业务流中接入军工级风控能力。</p>
                    </div>

                    <div className="bg-[#0D1117] rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
                        {/* Mac Window Header */}
                        <div className="flex items-center px-4 py-3 bg-[#161B22] border-b border-slate-800">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                            </div>
                            <div className="ml-4 text-xs font-mono text-slate-500 select-none">validate-transaction.ts</div>
                        </div>
                        {/* Code Body */}
                        <div className="p-6 md:p-8 overflow-x-auto text-sm font-mono leading-loose">
                            <pre>
                                <code>
                                    <span className="text-purple-400">const</span> <span className="text-blue-400">checkRisk</span> <span className="text-purple-400">=</span> <span className="text-purple-400">async</span> (deviceId, userId) <span className="text-purple-400">{'=>'}</span> {'{\n'}
                                    {'  '}<span className="text-purple-400">const</span> res <span className="text-purple-400">=</span> <span className="text-purple-400">await</span> <span className="text-emerald-300">fetch</span>(<span className="text-amber-300">'https://api.omnitrace.com/v1/risk/evaluate'</span>, {'{\n'}
                                    {'    '}method: <span className="text-amber-300">'POST'</span>,{'\n'}
                                    {'    '}headers: {'{\n'}
                                    {'      '}<span className="text-amber-300">'Content-Type'</span>: <span className="text-amber-300">'application/json'</span>,{'\n'}
                                    {'      '}<span className="text-amber-300">'x-api-key'</span>: process.env.OMNITRACE_API_KEY{'\n'}
                                    {'    }'},{'\n'}
                                    {'    '}body: <span className="text-blue-300">JSON</span>.<span className="text-emerald-300">stringify</span>({'{'} deviceId, userId {'}'}){'\n'}
                                    {'  }'});{'\n\n'}
                                    {'  '}<span className="text-purple-400">const</span> decision <span className="text-purple-400">=</span> <span className="text-purple-400">await</span> res.<span className="text-emerald-300">json</span>();{'\n'}
                                    {'  '}<span className="text-purple-400">if</span> (decision.status <span className="text-purple-400">===</span> <span className="text-amber-300">'REJECTED'</span>) {'{\n'}
                                    {'    '}<span className="text-purple-400">throw new</span> <span className="text-blue-300">Error</span>(<span className="text-amber-300">{`\`Transaction blocked: \${decision.reason}\``}</span>);{'\n'}
                                    {'  }'}{'\n'}
                                    {'  '}<span className="text-slate-500">// Continue core business logic...</span>{'\n'}
                                    {'}'}
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-32 pt-8 border-t border-slate-900 text-center text-slate-600 text-sm">
                    <p>© 2026 OmniTrace. Next-Gen Fraud Prevention API.</p>
                </div>
            </div>
        </div>
    );
}
