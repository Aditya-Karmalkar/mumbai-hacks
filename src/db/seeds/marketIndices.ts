import { db } from '@/db';
import { marketIndices } from '@/db/schema';

async function main() {
    const sampleIndices = [
        {
            indexName: 'Nifty 50',
            indexValue: 22450.75,
            changePercentage: 0.85,
            updatedAt: new Date().toISOString(),
        },
        {
            indexName: 'Sensex',
            indexValue: 74125.30,
            changePercentage: 0.72,
            updatedAt: new Date().toISOString(),
        },
        {
            indexName: 'Nifty Bank',
            indexValue: 48350.60,
            changePercentage: 1.12,
            updatedAt: new Date().toISOString(),
        }
    ];

    await db.insert(marketIndices).values(sampleIndices);
    
    console.log('✅ Market indices seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});