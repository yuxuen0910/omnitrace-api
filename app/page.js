'use client';

import { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import fpPromise from '@fingerprintjs/fingerprintjs';

// 动态引入力导向图组件，禁用 SSR
const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { ssr: false });

export default function Home() {
    const [apiKey, setApiKey] = useState('');
    const [userId, setUserId] = useState('U004');
    const [deviceId, setDeviceId] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fpStatus, setFpStatus] = useState('正在提取设备物理特征...');

    useEffect(() => {
        const getFingerprint = async () => {
            try {
                const fp = await fpPromise.load();
                const result = await fp.get();
                setDeviceId(result.visitorId);
                setFpStatus('✅ 真实设备指纹提取成功！');
            } catch (error) {
                setFpStatus('❌ 提取失败');
            }
        };
        getFingerprint();
    }, []);

    const testFraudAPI = async () => {
        setLoading(true);
        setResult(null);
        try {
            const res = await fetch('/api/fraud-check', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': apiKey
                },
                body: JSON.stringify({ userId, deviceId }),
            });
            const data = await res.json();
            setResult(data);
        } catch (error) {
            setResult({ error: '请求失败，请检查后端报错' });
        }
        setLoading(false);
    };

    // 根据后端返回的数据，构建图谱渲染需要的数据结构
    const graphData = useMemo(() => {
        if (result?.status !== 'REJECTED' || !result.suspects) return null;

        const nodes = [
            { id: deviceId, name: '作案设备\n' + deviceId.substring(0, 8) + '...', val: 20, color: '#f44336' }
        ];
        const links = [];

        result.suspects.forEach((suspect, index) => {
            const suspectId = `suspect_${index}`;
            nodes.push({ id: suspectId, name: suspect, val: 10, color: '#9e9e9e' });
            links.push({ source: suspectId, target: deviceId });
        });

        return { nodes, links };
    }, [result, deviceId]);

    return (
        <div style={{ padding: '50px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ color: '#333' }}>🛡️ AI 实时反欺诈 (天网全息版)</h1>
            <p style={{ color: '#666', marginBottom: '30px' }}>
                结合硬件探针与 Neo4j 图数据库，秒级捕捉并可视化展示黑产网络。
            </p>

            {/* 输入区域 */}
            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', fontWeight: 'bold', color: '#f57c00' }}>🔑 API 密钥 (API Key):</label>
                <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="请输入 LUMINA_RISK_API_KEY"
                    style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border: '1px solid #ccc' }}
                />
            </div>

            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontWeight: 'bold' }}>借款人 User ID:</label>
                    <input value={userId} onChange={(e) => setUserId(e.target.value)} style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border: '1px solid #ccc' }} />
                </div>
                <div style={{ flex: 2 }}>
                    <label style={{ display: 'block', fontWeight: 'bold', color: '#d32f2f' }}>🔒 你的真实硬件指纹:</label>
                    <input value={deviceId} readOnly style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border: '1px solid #ffcdd2', backgroundColor: '#ffebee', color: '#b71c1c', fontWeight: 'bold' }} />
                </div>
            </div>

            <button
                onClick={testFraudAPI} disabled={loading || !deviceId}
                style={{ backgroundColor: deviceId ? '#0070f3' : '#ccc', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold', width: '100%' }}
            >
                {loading ? '正在交叉比对图谱网络...' : '发起真实防欺诈审批测试'}
            </button>

            {/* 结果展示与【图谱可视化】区域 */}
            {result && (
                <div style={{
                    marginTop: '30px',
                    padding: '20px',
                    borderRadius: '8px',
                    backgroundColor: result.error ? '#fff3e0' : (result.status === 'REJECTED' ? '#ffebee' : '#e8f5e9'),
                    border: `2px solid ${result.error ? '#ff9800' : (result.status === 'REJECTED' ? '#f44336' : '#4caf50')}`
                }}>
                    <h3 style={{ marginTop: 0, color: result.error ? '#e65100' : (result.status === 'REJECTED' ? '#d32f2f' : '#2e7d32') }}>
                        {result.error ? '⚠️ 访问被拒绝：无效的 API 密钥' : (result.status === 'REJECTED' ? '🚨 拦截成功！锁定黑产团伙网络！' : '✅ 审核通过！未发现异常图谱关联')}
                    </h3>

                    <pre style={{ margin: '15px 0 0 0', whiteSpace: 'pre-wrap', wordWrap: 'break-word', color: result.error ? '#e65100' : '#333', fontSize: '14px' }}>
                        {JSON.stringify(result, null, 2)}
                    </pre>

                    {/* 如果是被拒绝，并且成功生成了图谱数据，就渲染酷炫的连线图 */}
                    {!result.error && result.status === 'REJECTED' && graphData && (
                        <div style={{ marginTop: '20px', height: '400px', backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
                            <ForceGraph2D
                                graphData={graphData}
                                nodeAutoColorBy="group"
                                nodeLabel="name"
                                width={750}
                                height={400}
                                linkDirectionalArrowLength={3.5}
                                linkDirectionalArrowRelPos={1}
                                nodeCanvasObject={(node, ctx, globalScale) => {
                                    const label = node.name;
                                    const fontSize = 14 / globalScale;
                                    ctx.font = `${fontSize}px Sans-Serif`;
                                    const textWidth = ctx.measureText(label).width;
                                    const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2);
                                    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                                    ctx.fillRect(node.x - bckgDimensions[0] / 2, node.y - bckgDimensions[1] / 2, ...bckgDimensions);
                                    ctx.textAlign = 'center';
                                    ctx.textBaseline = 'middle';
                                    ctx.fillStyle = node.color;
                                    ctx.fillText(label, node.x, node.y);
                                    node.__bckgDimensions = bckgDimensions;
                                }}
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
