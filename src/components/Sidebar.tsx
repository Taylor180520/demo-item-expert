import React from 'react';
import { Bot } from 'lucide-react';

interface SidebarProps {
  isCollapsed?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isCollapsed = false
}) => {
  return (
    <div className={`${isCollapsed ? 'w-16' : 'w-64'} bg-primary-color border-r border-gray-800 ${isCollapsed ? 'p-2' : 'p-5'} flex flex-col transition-all duration-300`}>
      <div className="mb-6">
        {/* Main Navigation - Only Dialogues */}
        <div 
          className={`w-full flex items-center ${isCollapsed ? 'p-2 justify-center' : 'p-3'} rounded-md mb-2 bg-purple-900 text-white`}
          title={isCollapsed ? 'Expert Dialogues' : ''}
        >
          <Bot size={18} className={isCollapsed ? '' : 'mr-3'} />
          {!isCollapsed && <span>Expert Dialogues</span>}
        </div>
      </div>
      
      {/* Optional: Add some helpful info when not collapsed */}
      {!isCollapsed && (
        <div className="flex-1 flex flex-col justify-end">
          <div className="bg-gray-800/30 rounded-lg p-4 border border-gray-700/50">
            <h3 className="text-white font-medium mb-2">💡 提示</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              与专业顾问进行对话，获得专业的建议和解决方案。
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;