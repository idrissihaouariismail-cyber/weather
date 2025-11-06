
import React, { useState } from 'react';
import Header from '../components/Header';
import { Bell, CloudRain, Wind, Cloud, ChevronRight, Info, Shield, GitBranch } from 'lucide-react';

const Toggle: React.FC<{ checked: boolean; onChange: (checked: boolean) => void }> = ({ checked, onChange }) => (
  <button onClick={() => onChange(!checked)} className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${checked ? 'bg-primary-blue' : 'bg-dark-accent'}`}>
    <span className={`block w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${checked ? 'translate-x-6' : ''}`} />
  </button>
);

const Settings: React.FC = () => {
  const [allAlerts, setAllAlerts] = useState(true);
  const [severeAlerts, setSevereAlerts] = useState(true);
  const [airQualityAlerts, setAirQualityAlerts] = useState(true);
  const [dustAlerts, setDustAlerts] = useState(false);
  const [airQualityLevel, setAirQualityLevel] = useState('sensitive');

  return (
    <div className="p-4 space-y-8">
      <Header title="Settings" showBackButton={true} />
      
      {/* Notification Preferences Section */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Notification Preferences</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-dark-card rounded-lg">
            <div>
              <div className="flex items-center"><Bell className="w-5 h-5 mr-3"/> All Weather Alerts</div>
              <p className="text-xs text-text-secondary mt-1 ml-8">Receive push notifications for important weather updates.</p>
            </div>
            <Toggle checked={allAlerts} onChange={setAllAlerts} />
          </div>
          
          <div className="flex justify-between items-center p-4 bg-dark-card rounded-lg">
            <div className="flex items-center"><CloudRain className="w-5 h-5 mr-3"/> Severe Weather Alerts</div>
            <Toggle checked={severeAlerts} onChange={setSevereAlerts} />
          </div>

          <div className="p-4 bg-dark-card rounded-lg">
            <div className="flex justify-between items-center">
              <div className="flex items-center"><Wind className="w-5 h-5 mr-3"/> Air Quality Alerts</div>
              <Toggle checked={airQualityAlerts} onChange={setAirQualityAlerts} />
            </div>
            {airQualityAlerts && (
              <div className="mt-4 pl-8 space-y-3">
                <div className="flex items-center" onClick={() => setAirQualityLevel('sensitive')}>
                  <input type="radio" name="aqi-level" value="sensitive" checked={airQualityLevel === 'sensitive'} readOnly className="w-4 h-4 text-primary-blue bg-gray-700 border-gray-600 focus:ring-primary-blue ring-offset-gray-800 focus:ring-2"/>
                  <label className="ml-2 text-sm font-medium">Unhealthy for Sensitive Groups</label>
                </div>
                <div className="flex items-center" onClick={() => setAirQualityLevel('all')}>
                  <input type="radio" name="aqi-level" value="all" checked={airQualityLevel === 'all'} readOnly className="w-4 h-4 text-primary-blue bg-gray-700 border-gray-600 focus:ring-primary-blue ring-offset-gray-800 focus:ring-2"/>
                  <label className="ml-2 text-sm font-medium">Unhealthy for All</label>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center p-4 bg-dark-card rounded-lg">
            <div className="flex items-center"><Cloud className="w-5 h-5 mr-3"/> Dust Storm Alerts</div>
            <Toggle checked={dustAlerts} onChange={setDustAlerts} />
          </div>
        </div>
      </section>

      {/* General Settings Section */}
      <section>
        <h2 className="text-lg font-semibold mb-4">General Settings</h2>
        <div className="bg-dark-card rounded-lg divide-y divide-dark-accent">
            <SettingsItem label="Units" value="Temperature, Wind Speed..." />
            <SettingsItem label="Language" value="Auto-detect" />
            <SettingsItem label="Manage Locations" />
        </div>
      </section>

      {/* About Section */}
      <section>
        <h2 className="text-lg font-semibold mb-4">About</h2>
        <div className="bg-dark-card rounded-lg divide-y divide-dark-accent">
            <SettingsItem label="App Version" value="1.2.3" icon={<Info className="w-5 h-5"/>}/>
            <SettingsItem label="Data Source" icon={<GitBranch className="w-5 h-5"/>}/>
            <SettingsItem label="Privacy Policy" icon={<Shield className="w-5 h-5"/>}/>
        </div>
      </section>
      
      <footer className="text-center text-xs text-text-secondary py-4">
        Weather App v1.2.3<br/>
        Data provided by Gemini AI
      </footer>
    </div>
  );
};

const SettingsItem: React.FC<{label: string, value?: string, icon?: React.ReactNode}> = ({label, value, icon}) => (
    <div className="flex justify-between items-center p-4 cursor-pointer hover:bg-dark-accent">
        <div className="flex items-center">
            {icon && <span className="mr-3 text-text-secondary">{icon}</span>}
            <span>{label}</span>
        </div>
        <div className="flex items-center text-text-secondary">
            {value && <span className="mr-2">{value}</span>}
            <ChevronRight className="w-5 h-5"/>
        </div>
    </div>
);

export default Settings;
