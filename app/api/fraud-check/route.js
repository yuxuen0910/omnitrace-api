import { NextResponse } from 'next/server';
import { getDriver } from '../../../lib/neo4j';

export async function POST(request) {
    let session;
    try {
        const apiKey = request.headers.get('x-api-key');
        if (!apiKey || apiKey !== process.env.OMNITRACE_API_KEY) {
            return NextResponse.json({ error: 'Unauthorized: Invalid OmniTrace API Key' }, { status: 401 });
        }

        const body = await request.json();
        const { userId, deviceId } = body;

        if (!userId || !deviceId) {
            return NextResponse.json({ error: 'Missing userId or deviceId' }, { status: 400 });
        }

        const driver = getDriver();
        session = driver.session();

        // 为了模拟和防止用户未在图里存在导致的异常，这里我们主要进行查询
        // 假设图中已有 User 和 Device 节点以及 [:USES_DEVICE] 关系
        const cypher = `
      MATCH (d:Device {deviceId: $deviceId})<-[:USES_DEVICE]-(other:User)
      RETURN count(DISTINCT other) AS connectedUsers, collect(DISTINCT other.name) AS suspectNames
    `;

        const result = await session.run(cypher, { deviceId });
        const record = result.records[0];

        // 如果没匹配到任何内容，record可能为空
        if (!record) {
            return NextResponse.json({ status: 'PASSED', message: '安全' }, { status: 200 });
        }

        // Neo4j 里的 count 返回的是 Integer 对象，需要转为普通数字
        const connectedUsers = record.get('connectedUsers').toNumber();
        const suspectNames = record.get('suspectNames');

        if (connectedUsers > 0) {
            return NextResponse.json(
                {
                    status: 'REJECTED',
                    reason: 'FRAUD_RING_DETECTED',
                    suspects: suspectNames,
                },
                { status: 403 }
            );
        }

        return NextResponse.json({ status: 'PASSED', message: '安全' }, { status: 200 });
    } catch (error) {
        console.error('Fraud Check Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    } finally {
        if (session) {
            await session.close();
        }
    }
}
