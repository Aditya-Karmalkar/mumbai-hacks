import { db } from '@/db';
import { users } from '@/db/schema';

async function main() {
    const currentTimestamp = new Date().toISOString();
    
    const sampleUsers = [
        {
            email: 'rajesh.kumar@example.com',
            name: 'Rajesh Kumar',
            phone: '+91-9876543210',
            riskTolerance: 'high',
            investmentExperience: 'advanced',
            createdAt: currentTimestamp,
            updatedAt: currentTimestamp,
        },
        {
            email: 'priya.sharma@example.com',
            name: 'Priya Sharma',
            phone: '+91-9876543211',
            riskTolerance: 'medium',
            investmentExperience: 'intermediate',
            createdAt: currentTimestamp,
            updatedAt: currentTimestamp,
        },
        {
            email: 'amit.patel@example.com',
            name: 'Amit Patel',
            phone: '+91-9876543212',
            riskTolerance: 'low',
            investmentExperience: 'beginner',
            createdAt: currentTimestamp,
            updatedAt: currentTimestamp,
        },
        {
            email: 'sneha.reddy@example.com',
            name: 'Sneha Reddy',
            phone: '+91-9876543213',
            riskTolerance: 'high',
            investmentExperience: 'advanced',
            createdAt: currentTimestamp,
            updatedAt: currentTimestamp,
        },
        {
            email: 'vikram.singh@example.com',
            name: 'Vikram Singh',
            phone: '+91-9876543214',
            riskTolerance: 'medium',
            investmentExperience: 'beginner',
            createdAt: currentTimestamp,
            updatedAt: currentTimestamp,
        }
    ];

    await db.insert(users).values(sampleUsers);
    
    console.log('✅ Users seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});