import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMessageSquare, FiMail, FiPhone, FiCheck, FiTrash2, FiCalendar } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './AdminMessages.css';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await api.get('/contact');
      setMessages(Array.isArray(response.data) ? response.data : response.data?.messages || []);
    } catch (error) {
      toast.error('Failed to fetch messages');
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await api.put(`/contact/${id}/read`);
      setMessages((messages || []).map(m => 
        m._id === id ? { ...m, isRead: true } : m
      ));
      if (selectedMessage?._id === id) {
        setSelectedMessage({ ...selectedMessage, isRead: true });
      }
    } catch (error) {
      toast.error('Failed to update message');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await api.delete(`/contact/${id}`);
        setMessages((messages || []).filter(m => m._id !== id));
        if (selectedMessage?._id === id) {
          setSelectedMessage(null);
        }
        toast.success('Message deleted');
      } catch (error) {
        toast.error('Failed to delete message');
      }
    }
  };

  const unreadCount = (messages || []).filter(m => !m.isRead).length;

  if (loading) {
    return (
      <div className="admin-messages">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-messages">
      <div className="page-header">
        <h1>
          <FiMessageSquare /> Messages
          {unreadCount > 0 && <span className="unread-badge">{unreadCount} new</span>}
        </h1>
      </div>

      <div className="messages-layout">
        {/* Messages List */}
        <div className="messages-list">
          {messages.length === 0 ? (
            <div className="empty-state">
              <FiMessageSquare />
              <h3>No Messages</h3>
              <p>No contact messages yet</p>
            </div>
          ) : (
            messages.map((message, index) => (
              <motion.div
                key={message._id}
                className={`message-item ${!message.isRead ? 'unread' : ''} ${selectedMessage?._id === message._id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedMessage(message);
                  if (!message.isRead) {
                    handleMarkAsRead(message._id);
                  }
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="message-avatar">
                  {message.name?.charAt(0).toUpperCase()}
                </div>
                <div className="message-preview">
                  <div className="message-header">
                    <h4>{message.name}</h4>
                    <span className="message-time">
                      {new Date(message.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="message-subject">{message.subject}</p>
                  <p className="message-excerpt">{message.message.substring(0, 50)}...</p>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Message Detail */}
        <div className="message-detail">
          {selectedMessage ? (
            <>
              <div className="detail-header">
                <div className="sender-info">
                  <div className="sender-avatar">
                    {selectedMessage.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3>{selectedMessage.name}</h3>
                    <div className="sender-contact">
                      <span><FiMail /> {selectedMessage.email}</span>
                      <span><FiPhone /> {selectedMessage.phone}</span>
                    </div>
                  </div>
                </div>
                <div className="detail-actions">
                  <button 
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(selectedMessage._id)}
                  >
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </div>
              <div className="detail-content">
                <div className="message-meta">
                  <span className="subject-badge">{selectedMessage.subject}</span>
                  <span className="message-date">
                    <FiCalendar />
                    {new Date(selectedMessage.createdAt).toLocaleString()}
                  </span>
                </div>
                <div className="message-body">
                  {selectedMessage.message}
                </div>
              </div>
              <div className="detail-footer">
                <a 
                  href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                  className="btn btn-primary"
                >
                  <FiMail /> Reply via Email
                </a>
              </div>
            </>
          ) : (
            <div className="no-selection">
              <FiMessageSquare />
              <p>Select a message to view</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;
