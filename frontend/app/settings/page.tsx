'use client';

import { useState, useEffect, useRef } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { ProtectedRoute } from '@/lib/auth';
import { userAPI } from '@/lib/api';
import { FiDownload, FiUpload, FiFile, FiX, FiUser, FiLock, FiCreditCard, FiAward, FiBell, FiFolder } from 'react-icons/fi';

interface User {
  name: string;
  email: string;
  mobile: string;
  dob: string;
  birthPlace: string;
  residencePlace: string;
  birthStar: string;
  nakshatra: string;
  personalInfo?: {
    gender: string;
    occupation: string;
    maritalStatus: string;
  };
  billingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  loginSecurity?: {
    twoFactorEnabled: boolean;
    lastLogin: string;
  };
  notifications?: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  documents?: Array<{
    name: string;
    url: string;
    uploadedAt: string;
    type?: string;
  }>;
}

interface Certificate {
  id: string;
  courseName: string;
  issuedDate: string;
  certificateNumber: string;
  downloadUrl: string;
}

export default function SettingsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [documents, setDocuments] = useState<Array<{ name: string; url: string; uploadedAt: string; type: string }>>([]);
  const [documentType, setDocumentType] = useState<string>('ID Proof');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Dummy certificates
  const [certificates] = useState<Certificate[]>([
    {
      id: '1',
      courseName: 'Complete Tarot Reading Mastery',
      issuedDate: '2024-01-15',
      certificateNumber: 'CERT-TAROT-2024-001',
      downloadUrl: '#',
    },
    {
      id: '2',
      courseName: 'Advanced Astrology Course',
      issuedDate: '2024-02-20',
      certificateNumber: 'CERT-ASTRO-2024-002',
      downloadUrl: '#',
    },
  ]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await userAPI.getProfile();
        setUser(res.data);
        // Initialize documents from user data or use dummy data
        if (res.data.documents && res.data.documents.length > 0) {
          setDocuments(res.data.documents.map((doc: any) => ({
            ...doc,
            type: doc.type || 'Other',
          })));
        } else {
          // Add some dummy documents
          setDocuments([
            {
              name: 'Passport.pdf',
              url: '#',
              uploadedAt: new Date().toISOString(),
              type: 'ID Proof',
            },
            {
              name: 'Aadhar Card.pdf',
              url: '#',
              uploadedAt: new Date().toISOString(),
              type: 'ID Proof',
            },
            {
              name: 'Birth Certificate.pdf',
              url: '#',
              uploadedAt: new Date().toISOString(),
              type: 'Birth Certificate',
            },
          ]);
        }
      } catch (error) {
        console.error('Error fetching user:', error);
        // Use dummy data in bypass mode
        setDocuments([
          {
            name: 'Passport.pdf',
            url: '#',
            uploadedAt: new Date().toISOString(),
            type: 'ID Proof',
          },
          {
            name: 'Aadhar Card.pdf',
            url: '#',
            uploadedAt: new Date().toISOString(),
            type: 'ID Proof',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newDocument = {
        name: file.name,
        url: URL.createObjectURL(file),
        uploadedAt: new Date().toISOString(),
        type: documentType,
      };
      setDocuments([...documents, newDocument]);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDownload = (url: string, name: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDeleteDocument = (index: number) => {
    setDocuments(documents.filter((_, i) => i !== index));
  };

  const settingsCards = [
    {
      id: 'personal-info',
      title: 'Personal Info',
      icon: FiUser,
      description: 'Update your personal information',
    },
    {
      id: 'login-security',
      title: 'Login & Security',
      icon: FiLock,
      description: 'Manage your account security',
    },
    {
      id: 'payments-orders',
      title: 'Payments & Orders',
      icon: FiCreditCard,
      description: 'View payment methods and order history',
    },
    {
      id: 'certificates',
      title: 'Course Certificates',
      icon: FiAward,
      description: 'Download your course certificates',
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: FiBell,
      description: 'Manage notification preferences',
    },
    {
      id: 'documents',
      title: 'My Documents',
      icon: FiFolder,
      description: 'Upload and manage your documents',
    },
  ];

  if (loading) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-gray-800">Settings</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {settingsCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.id}
                  onClick={() => setActivePanel(card.id)}
                  className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="text-4xl mb-3 text-primary-600">
                    <IconComponent />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-600">{card.description}</p>
                </div>
              );
            })}
          </div>

          {/* Side Panel */}
          {activePanel && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-end">
              <div className="bg-white w-full max-w-2xl h-full overflow-y-auto p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">
                    {settingsCards.find((c) => c.id === activePanel)?.title}
                  </h2>
                  <button
                    onClick={() => setActivePanel(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Personal Info Panel */}
                {activePanel === 'personal-info' && user && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user.name}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue={user.email}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile
                      </label>
                      <input
                        type="tel"
                        defaultValue={user.mobile}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        defaultValue={user.dob ? new Date(user.dob).toISOString().split('T')[0] : ''}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <button className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700">
                      Save Changes
                    </button>
                  </div>
                )}

                {/* Login & Security Panel */}
                {activePanel === 'login-security' && user && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-semibold">Two-Factor Authentication</h3>
                        <p className="text-sm text-gray-600">Add an extra layer of security</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={user.loginSecurity?.twoFactorEnabled}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Login
                      </label>
                      <p className="text-gray-600">
                        {user.loginSecurity?.lastLogin
                          ? new Date(user.loginSecurity.lastLogin).toLocaleString()
                          : 'N/A'}
                      </p>
                    </div>
                    <button className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700">
                      Change Password
                    </button>
                  </div>
                )}

                {/* Notifications Panel */}
                {activePanel === 'notifications' && user && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-semibold">Email Notifications</h3>
                        <p className="text-sm text-gray-600">Receive updates via email</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={user.notifications?.email}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-semibold">SMS Notifications</h3>
                        <p className="text-sm text-gray-600">Receive updates via SMS</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={user.notifications?.sms}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-semibold">Push Notifications</h3>
                        <p className="text-sm text-gray-600">Receive push notifications</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={user.notifications?.push}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <button className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700">
                      Save Preferences
                    </button>
                  </div>
                )}

                {/* Documents Panel */}
                {activePanel === 'documents' && (
                  <div className="space-y-6">
                    {/* Upload Section */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                      <h3 className="text-lg font-semibold mb-4 text-gray-800">Upload Document</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Document Type
                          </label>
                          <select
                            value={documentType}
                            onChange={(e) => setDocumentType(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          >
                            <option value="ID Proof">ID Proof</option>
                            <option value="Birth Certificate">Birth Certificate</option>
                            <option value="Address Proof">Address Proof</option>
                            <option value="Educational Certificate">Educational Certificate</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div>
                          <input
                            ref={fileInputRef}
                            type="file"
                            onChange={handleFileUpload}
                            className="hidden"
                            id="file-upload"
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                          />
                          <label
                            htmlFor="file-upload"
                            className="flex items-center justify-center space-x-2 w-full bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 cursor-pointer transition-colors"
                          >
                            <FiUpload className="text-lg" />
                            <span>Choose File to Upload</span>
                          </label>
                          <p className="text-xs text-gray-500 mt-2 text-center">
                            Supported formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Documents List */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-gray-800">
                        My Documents ({documents.length})
                      </h3>
                      {documents.length > 0 ? (
                        <div className="space-y-3">
                          {documents.map((doc, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                              <div className="flex items-center space-x-3 flex-1">
                                <FiFile className="text-primary-600 text-xl" />
                                <div className="flex-1">
                                  <p className="font-medium text-gray-800">{doc.name}</p>
                                  <div className="flex items-center space-x-4 mt-1">
                                    <span className="text-xs text-gray-500">
                                      Type: {doc.type}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                      Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => handleDownload(doc.url, doc.name)}
                                  className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                  title="Download"
                                >
                                  <FiDownload className="text-lg" />
                                </button>
                                <button
                                  onClick={() => handleDeleteDocument(index)}
                                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                  title="Delete"
                                >
                                  <FiX className="text-lg" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          <FiFile className="text-4xl mx-auto mb-2 text-gray-400" />
                          <p>No documents uploaded yet</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Certificates Panel */}
                {activePanel === 'certificates' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-gray-800">
                        Course Certificates ({certificates.length})
                      </h3>
                      {certificates.length > 0 ? (
                        <div className="space-y-4">
                          {certificates.map((cert) => (
                            <div
                              key={cert.id}
                              className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h4 className="text-lg font-semibold text-gray-800 mb-2">
                                    {cert.courseName}
                                  </h4>
                                  <div className="space-y-1 text-sm text-gray-600">
                                    <p>
                                      <span className="font-medium">Certificate Number:</span>{' '}
                                      {cert.certificateNumber}
                                    </p>
                                    <p>
                                      <span className="font-medium">Issued Date:</span>{' '}
                                      {new Date(cert.issuedDate).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                      })}
                                    </p>
                                  </div>
                                </div>
                                <button
                                  onClick={() => handleDownload(cert.downloadUrl, `${cert.courseName}_Certificate.pdf`)}
                                  className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                                >
                                  <FiDownload className="text-lg" />
                                  <span>Download</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          <p>No certificates available yet</p>
                          <p className="text-sm mt-2">Complete courses to earn certificates</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}

