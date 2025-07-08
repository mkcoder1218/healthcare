import React, { ReactNode } from 'react';

interface StatusCardProps {
  title: string;
  value: number;
  increase?: number;
  total?: number;
  icon: ReactNode;
}

const StatusCard: React.FC<StatusCardProps> = ({
  title,
  value,
  increase,
  total,
  icon
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <div className="flex items-end mt-2">
            <h3 className="text-2xl font-bold mr-2">{value.toLocaleString()}</h3>
            {total && <p className="text-sm text-gray-500">of {total.toLocaleString()}</p>}
          </div>
          {increase !== undefined && (
            <p className={`text-sm mt-2 flex items-center ${increase >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {increase >= 0 ? (
                <>
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  {increase}%
                </>
              ) : (
                <>
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                  {Math.abs(increase)}%
                </>
              )}
              <span className="ml-1">from last month</span>
            </p>
          )}
        </div>
        <div className="bg-blue-50 p-3 rounded-full">{icon}</div>
      </div>
    </div>
  );
};

export default StatusCard; 