import { useState, useEffect } from 'react';
import { checkBackendHealth } from '../../services/api';

const ApiTest = () => {
  const [status, setStatus] = useState('Checking...');
  const [healthData, setHealthData] = useState(null);

  useEffect(() => {
    const testConnection = async () => {
      try {
        console.log('Testing backend connection...');
        const data = await checkBackendHealth();
        setHealthData(data);
        setStatus('✅ Connected Successfully');
      } catch (error) {
        setStatus('❌ Connection Failed');
        console.error('Connection error:', error);
      }
    };

    testConnection();
  }, []);

  return (
    <div style={{ 
      padding: '20px', 
      background: '#f0f0f0', 
      margin: '20px',
      borderRadius: '8px'
    }}>
      <h2>Backend Connection Test</h2>
      <p><strong>Status:</strong> {status}</p>
      {healthData && (
        <pre style={{ background: 'white', padding: '10px', borderRadius: '4px' }}>
          {JSON.stringify(healthData, null, 2)}
        </pre>
      )}
    </div>
  );
};

export default ApiTest;

