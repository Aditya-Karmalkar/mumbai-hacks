import { db } from '@/db';
import { portfolios } from '@/db/schema';

async function main() {
    const samplePortfolios = [
        // User 1 (Rajesh - High Risk, Advanced)
        {
            userId: 1,
            portfolioName: 'Aggressive Growth Portfolio',
            totalValue: 1550000,
            currentReturns: 18.5,
            targetReturns: 25,
            allocationStrategy: '80% equity, 15% gold, 5% crypto',
            status: 'active',
            createdAt: new Date('2023-03-15').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        {
            userId: 1,
            portfolioName: 'Tech Stocks Portfolio',
            totalValue: 875000,
            currentReturns: 22.3,
            targetReturns: 30,
            allocationStrategy: '100% IT stocks',
            status: 'active',
            createdAt: new Date('2023-06-10').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        {
            userId: 1,
            portfolioName: 'Dividend Portfolio',
            totalValue: 600000,
            currentReturns: 8.5,
            targetReturns: 12,
            allocationStrategy: '100% dividend yield stocks',
            status: 'paused',
            createdAt: new Date('2023-09-20').toISOString(),
            updatedAt: new Date('2024-11-15').toISOString(),
        },
        
        // User 2 (Priya - Medium Risk, Intermediate)
        {
            userId: 2,
            portfolioName: 'Balanced Portfolio',
            totalValue: 1200000,
            currentReturns: 12.8,
            targetReturns: 15,
            allocationStrategy: '60% equity, 30% debt, 10% gold',
            status: 'active',
            createdAt: new Date('2023-02-05').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        {
            userId: 2,
            portfolioName: 'Retirement Fund',
            totalValue: 2500000,
            currentReturns: 10.5,
            targetReturns: 12,
            allocationStrategy: '50% equity, 40% debt, 10% NPS',
            status: 'active',
            createdAt: new Date('2023-01-10').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        
        // User 3 (Amit - Low Risk, Beginner)
        {
            userId: 3,
            portfolioName: 'Conservative Portfolio',
            totalValue: 550000,
            currentReturns: 7.2,
            targetReturns: 10,
            allocationStrategy: '30% equity, 60% debt, 10% FD',
            status: 'active',
            createdAt: new Date('2023-08-12').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        {
            userId: 3,
            portfolioName: 'Emergency Fund',
            totalValue: 300000,
            currentReturns: 6.5,
            targetReturns: 8,
            allocationStrategy: '100% liquid funds',
            status: 'active',
            createdAt: new Date('2023-07-25').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        {
            userId: 3,
            portfolioName: 'Goal Based Portfolio',
            totalValue: 200000,
            currentReturns: 5.8,
            targetReturns: 10,
            allocationStrategy: 'ELSS + debt funds',
            status: 'active',
            createdAt: new Date('2024-04-01').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        
        // User 4 (Sneha - High Risk, Advanced)
        {
            userId: 4,
            portfolioName: 'Wealth Creation Portfolio',
            totalValue: 1800000,
            currentReturns: 20.8,
            targetReturns: 28,
            allocationStrategy: '70% equity, 20% mutual funds, 10% crypto',
            status: 'active',
            createdAt: new Date('2023-04-20').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        {
            userId: 4,
            portfolioName: 'International Portfolio',
            totalValue: 1050000,
            currentReturns: 15.2,
            targetReturns: 20,
            allocationStrategy: '100% international equity',
            status: 'active',
            createdAt: new Date('2023-10-05').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        
        // User 5 (Vikram - Medium Risk, Beginner)
        {
            userId: 5,
            portfolioName: 'First Investment Portfolio',
            totalValue: 400000,
            currentReturns: 9.5,
            targetReturns: 12,
            allocationStrategy: '50% equity index, 40% debt, 10% gold',
            status: 'active',
            createdAt: new Date('2024-01-15').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
        {
            userId: 5,
            portfolioName: 'SIP Portfolio',
            totalValue: 250000,
            currentReturns: 11.2,
            targetReturns: 15,
            allocationStrategy: '100% diversified equity MF',
            status: 'active',
            createdAt: new Date('2024-03-01').toISOString(),
            updatedAt: new Date('2024-12-20').toISOString(),
        },
    ];

    await db.insert(portfolios).values(samplePortfolios);
    
    console.log('✅ Portfolios seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});