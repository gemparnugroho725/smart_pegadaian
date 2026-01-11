import React from 'react';
import { CheckCircle, Circle, Clock } from 'lucide-react';

const Timeline = ({ events }) => {
    return (
        <div style={{ position: 'relative', paddingLeft: '1rem' }}>
            {/* Vertical Line */}
            <div style={{
                position: 'absolute',
                left: '19px',
                top: '8px',
                bottom: '24px',
                width: '2px',
                background: '#e0e0e0',
                zIndex: 0
            }}></div>

            {events.map((event, index) => {
                const isCompleted = event.status === 'completed';
                const isCurrent = event.status === 'current';

                return (
                    <div key={index} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
                        <div style={{
                            background: 'white',
                            padding: '4px 0', // Vertical spacing for icon to break line
                        }}>
                            {isCompleted ? (
                                <CheckCircle size={24} color="var(--color-success)" fill="white" />
                            ) : isCurrent ? (
                                <Clock size={24} color="var(--color-gold-primary)" fill="white" />
                            ) : (
                                <Circle size={24} color="#e0e0e0" fill="white" />
                            )}
                        </div>
                        <div>
                            <h4 style={{
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                color: isCurrent ? 'var(--color-gold-primary)' : isCompleted ? 'black' : '#999'
                            }}>
                                {event.title}
                            </h4>
                            <p style={{ fontSize: '0.75rem', color: '#666' }}>{event.date}</p>
                            {event.hash && (
                                <p style={{ fontSize: '0.70rem', color: '#999', fontFamily: 'monospace', marginTop: '2px' }}>
                                    TX: {event.hash.substring(0, 10)}...
                                </p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Timeline;
