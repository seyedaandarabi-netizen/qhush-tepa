
import React, { useState, useEffect } from 'react';
import { 
  INITIAL_DOCUMENTS 
} from './constants';
import { 
  BranchType, 
  Document, 
  User 
} from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import GlobalDashboard from './components/GlobalDashboard';
import DocumentList from './components/DocumentList';
import DocumentForm from './components/DocumentForm';
import DepartmentView from './components/DepartmentView';
import Login from './components/Login';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'documents' | 'department' | 'form'>('dashboard');
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);

  useEffect(() => {
    // Simulate real-time data loading from "cloud"
    const savedDocs = localStorage.getItem('qt_documents');
    if (savedDocs) {
      setDocuments(JSON.parse(savedDocs));
    } else {
      setDocuments(INITIAL_DOCUMENTS);
      localStorage.setItem('qt_documents', JSON.stringify(INITIAL_DOCUMENTS));
    }

    const savedUser = localStorage.getItem('qt_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const updateDocuments = (newDocs: Document[]) => {
    setDocuments(newDocs);
    localStorage.setItem('qt_documents', JSON.stringify(newDocs));
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('qt_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('qt_user');
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-950 text-slate-100 overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={(tab) => setActiveTab(tab)} 
        userBranch={currentUser.branch}
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header user={currentUser} onLogout={handleLogout} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
          {activeTab === 'dashboard' && (
            <GlobalDashboard documents={documents} />
          )}
          
          {activeTab === 'documents' && (
            <div className="animate-slide-in-right">
              <DocumentList 
                documents={documents} 
                setDocuments={updateDocuments}
                onSelectDoc={(doc) => {
                  setSelectedDoc(doc);
                  setActiveTab('form');
                }}
              />
            </div>
          )}

          {activeTab === 'form' && (
            <div className="animate-scale-in">
              <DocumentForm 
                doc={selectedDoc} 
                onSave={(newDoc) => {
                  const exists = documents.find(d => d.id === newDoc.id);
                  const updated = exists 
                    ? documents.map(d => d.id === newDoc.id ? newDoc : d)
                    : [newDoc, ...documents];
                  updateDocuments(updated);
                  setActiveTab('documents');
                  setSelectedDoc(null);
                }}
                onCancel={() => {
                  setActiveTab('documents');
                  setSelectedDoc(null);
                }}
              />
            </div>
          )}

          {activeTab === 'department' && (
            <DepartmentView 
              branch={currentUser.branch} 
              documents={documents} 
              updateDocuments={updateDocuments}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
