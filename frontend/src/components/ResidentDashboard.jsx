import React from 'react';
import WelfareChecker from './WelfareChecker';
import VillageFunds from './VillageFunds';
import Infrastructure from './Infrastructure';

const ResidentDashboard = () => {
    return (
        <div style={{ padding: '20px', background: '#f4f7f6' }}>
            <header style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1>🏡 Welcome to Smart Village Portal</h1>
                <p>Access your services and monitor village progress below.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
                {/* Section 1: Services */}
                <section>
                    <WelfareChecker />
                </section>

                {/* Section 2: Transparency */}
                <section>
                    <VillageFunds />
                </section>

                {/* Section 3: Live Infrastructure */}
                <section>
                    <Infrastructure />
                </section>
            </div>
        </div>
    );
};

export default ResidentDashboard;