import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Save } from 'lucide-react';
import { SectionId, CalendarState } from '../types';

const STORAGE_KEY = 'appartement_les_menuires_calendar_data';

const Calendar: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [calendarData, setCalendarData] = useState<CalendarState>({});
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false); // Visual indicator mostly, as we auto-save often

  // Load data on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setCalendarData(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse calendar data", e);
      }
    }
  }, []);

  // Save data helper
  const saveToStorage = (newData: CalendarState) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    setCalendarData(newData);
    setHasUnsavedChanges(false);
  };

  const handlePriceChange = (week: number, value: string) => {
    const key = `${selectedYear}-${week}`;
    const currentWeekData = calendarData[key] || { price: '', booked: false, note: '' };
    const newData = {
      ...calendarData,
      [key]: { ...currentWeekData, price: value }
    };
    saveToStorage(newData);
  };

  const handleBookedChange = (week: number, checked: boolean) => {
    const key = `${selectedYear}-${week}`;
    const currentWeekData = calendarData[key] || { price: '', booked: false, note: '' };
    const newData = {
      ...calendarData,
      [key]: { ...currentWeekData, booked: checked }
    };
    saveToStorage(newData);
  };

  const handleNoteChange = (week: number, value: string) => {
    const key = `${selectedYear}-${week}`;
    const currentWeekData = calendarData[key] || { price: '', booked: false, note: '' };
    const newData = {
      ...calendarData,
      [key]: { ...currentWeekData, note: value }
    };
    saveToStorage(newData);
  };

  // Generate weeks 1-52
  const weeks = Array.from({ length: 52 }, (_, i) => i + 1);

  return (
    <section id={SectionId.KALENDER} className="py-20 bg-gray-50 border-y border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
            <CalendarIcon className="text-primary" />
            Huurkalender & Prijzen
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Bekijk hier de beschikbaarheid per week. Deze gegevens worden lokaal opgeslagen in je browser voor deze demo.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Controls */}
          <div className="p-6 bg-gray-50 border-b border-gray-200 flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <label htmlFor="year-select" className="font-medium text-gray-700">Jaar:</label>
              <select
                id="year-select"
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="block w-32 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2 px-3 border"
              >
                {[currentYear, currentYear + 1, currentYear + 2].map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            <div className="text-xs text-gray-500 bg-blue-50 px-3 py-2 rounded-md border border-blue-100 flex items-center gap-2">
              <Save size={14} />
              Wijzigingen worden automatisch lokaal opgeslagen
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto max-h-[500px]">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100 sticky top-0 z-10 shadow-sm">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider w-20">
                    Week
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider w-40">
                    Prijs (€)
                  </th>
                  <th scope="col" className="px-6 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-24">
                    Bezet
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Notitie
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {weeks.map((week) => {
                  const key = `${selectedYear}-${week}`;
                  const data = calendarData[key] || { price: '', booked: false, note: '' };
                  
                  return (
                    <tr 
                      key={week} 
                      className={`hover:bg-gray-50 transition-colors ${data.booked ? 'bg-red-50 hover:bg-red-100' : ''}`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {week}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="relative rounded-md shadow-sm max-w-[120px]">
                          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <span className="text-gray-500 sm:text-sm">€</span>
                          </div>
                          <input
                            type="number"
                            min="0"
                            className="block w-full rounded-md border-gray-300 pl-7 pr-3 focus:border-primary focus:ring-primary sm:text-sm border py-1.5"
                            placeholder="0"
                            value={data.price}
                            onChange={(e) => handlePriceChange(week, e.target.value)}
                          />
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <input
                          type="checkbox"
                          className="h-5 w-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                          checked={data.booked}
                          onChange={(e) => handleBookedChange(week, e.target.checked)}
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <input
                            type="text"
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm border py-1.5 px-3"
                            placeholder="Bijv. Kerstvakantie"
                            value={data.note}
                            onChange={(e) => handleNoteChange(week, e.target.value)}
                          />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        
        <p className="mt-4 text-xs text-center text-gray-500">
          * Prijzen zijn per week exclusief schoonmaak en toeristenbelasting.
        </p>
      </div>
    </section>
  );
};

export default Calendar;
