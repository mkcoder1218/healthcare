import React, { useState } from 'react';
import { Dropdown, Badge, Button, ListGroup } from 'react-bootstrap';
import { useNotifications } from '../../contexts/NotificationContext';
import { Link, useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

const NotificationCenter: React.FC = () => {
  const { 
    notifications, 
    unreadCount, 
    loading,
    markAsRead, 
    markAllAsRead, 
    deleteNotification,
    deleteAllNotifications
  } = useNotifications();
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const handleToggle = (isOpen: boolean) => {
    setShow(isOpen);
  };

  const handleNotificationClick = async (id: string, isRead: boolean, link?: string) => {
    if (!isRead) {
      await markAsRead(id);
    }
    
    if (link) {
      navigate(link);
    }
    
    setShow(false);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'info':
        return <i className="bi bi-info-circle text-info me-2"></i>;
      case 'success':
        return <i className="bi bi-check-circle text-success me-2"></i>;
      case 'warning':
        return <i className="bi bi-exclamation-triangle text-warning me-2"></i>;
      case 'error':
        return <i className="bi bi-x-circle text-danger me-2"></i>;
      default:
        return <i className="bi bi-bell text-primary me-2"></i>;
    }
  };

  const handleMarkAllAsRead = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await markAllAsRead();
  };

  const handleDeleteAll = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteAllNotifications();
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    await deleteNotification(id);
  };

  return (
    <Dropdown show={show} onToggle={handleToggle} align="end">
      <Dropdown.Toggle 
        variant="light" 
        id="notification-dropdown"
        className="position-relative border-0 rounded-circle p-1"
        style={{ width: '40px', height: '40px' }}
      >
        <i className="bi bi-bell fs-5"></i>
        {unreadCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </Dropdown.Toggle>

      <Dropdown.Menu className="shadow-sm border-0 p-0" style={{ width: '320px', maxHeight: '500px', overflowY: 'auto' }}>
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h6 className="mb-0">Notifications</h6>
          <div>
            {unreadCount > 0 && (
              <Button 
                variant="link" 
                size="sm" 
                className="text-decoration-none p-0 me-2"
                onClick={handleMarkAllAsRead}
              >
                Mark all as read
              </Button>
            )}
            <Button 
              variant="link" 
              size="sm" 
              className="text-decoration-none text-danger p-0"
              onClick={handleDeleteAll}
            >
              Clear all
            </Button>
          </div>
        </div>
        
        {loading ? (
          <div className="text-center p-3">
            <div className="spinner-border spinner-border-sm text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center p-4 text-muted">
            <i className="bi bi-bell-slash fs-3 mb-2"></i>
            <p className="mb-0">No notifications</p>
          </div>
        ) : (
          <ListGroup variant="flush">
            {notifications.map((notification) => (
              <ListGroup.Item 
                key={notification.id}
                action
                className={`border-bottom ${!notification.isRead ? 'bg-light' : ''}`}
                onClick={() => handleNotificationClick(notification.id, notification.isRead, notification.link)}
              >
                <div className="d-flex">
                  <div className="me-2">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="fw-bold">{notification.title}</span>
                      <Button 
                        variant="link" 
                        className="p-0 text-danger"
                        onClick={(e) => handleDelete(e, notification.id)}
                      >
                        <i className="bi bi-x"></i>
                      </Button>
                    </div>
                    <p className="mb-1 small">{notification.message}</p>
                    <div className="text-muted small">
                      {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                    </div>
                  </div>
                </div>
                {!notification.isRead && (
                  <div className="position-absolute top-50 end-0 translate-middle-y me-4">
                    <div className="bg-primary rounded-circle" style={{ width: '8px', height: '8px' }}></div>
                  </div>
                )}
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
        
        <div className="text-center p-2 border-top">
          <Link 
            to="/notifications" 
            className="text-decoration-none small"
            onClick={() => setShow(false)}
          >
            View all notifications
          </Link>
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default NotificationCenter; 