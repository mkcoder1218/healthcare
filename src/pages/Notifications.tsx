import React, { useState } from 'react';
import { Card, Button, ListGroup, Dropdown, Form, InputGroup } from 'react-bootstrap';
import { useNotifications } from '../contexts/NotificationContext';
import { formatDistanceToNow, format } from 'date-fns';
import { Notification } from '../services/notification.service';

const Notifications: React.FC = () => {
  const { 
    notifications, 
    loading, 
    error,
    markAsRead, 
    markAllAsRead, 
    deleteNotification,
    deleteAllNotifications,
    fetchNotifications
  } = useNotifications();
  
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');
  const [searchTerm, setSearchTerm] = useState('');

  const handleRefresh = () => {
    fetchNotifications();
  };

  const handleMarkAllAsRead = async () => {
    await markAllAsRead();
  };

  const handleClearAll = async () => {
    if (window.confirm('Are you sure you want to delete all notifications?')) {
      await deleteAllNotifications();
    }
  };

  const handleMarkAsRead = async (id: string) => {
    await markAsRead(id);
  };

  const handleDelete = async (id: string) => {
    await deleteNotification(id);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'info':
        return <i className="bi bi-info-circle text-info fs-4"></i>;
      case 'success':
        return <i className="bi bi-check-circle text-success fs-4"></i>;
      case 'warning':
        return <i className="bi bi-exclamation-triangle text-warning fs-4"></i>;
      case 'error':
        return <i className="bi bi-x-circle text-danger fs-4"></i>;
      default:
        return <i className="bi bi-bell text-primary fs-4"></i>;
    }
  };

  const filteredNotifications = notifications
    .filter(notification => {
      if (filter === 'unread') return !notification.isRead;
      if (filter === 'read') return notification.isRead;
      return true;
    })
    .filter(notification => {
      if (!searchTerm) return true;
      const search = searchTerm.toLowerCase();
      return (
        notification.title.toLowerCase().includes(search) ||
        notification.message.toLowerCase().includes(search)
      );
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="container-fluid px-0">
      <Card className="shadow-sm">
        <Card.Header className="d-flex justify-content-between align-items-center py-3">
          <h5 className="mb-0">All Notifications</h5>
          <div>
            <Button 
              variant="outline-primary" 
              size="sm"
              className="me-2"
              onClick={handleRefresh}
              disabled={loading}
            >
              <i className="bi bi-arrow-clockwise me-1"></i>
              Refresh
            </Button>
            <Button 
              variant="outline-secondary" 
              size="sm"
              className="me-2"
              onClick={handleMarkAllAsRead}
            >
              <i className="bi bi-check-all me-1"></i>
              Mark All as Read
            </Button>
            <Button 
              variant="outline-danger" 
              size="sm"
              onClick={handleClearAll}
            >
              <i className="bi bi-trash me-1"></i>
              Clear All
            </Button>
          </div>
        </Card.Header>
        <Card.Body>
          <div className="row mb-4">
            <div className="col-md-4">
              <InputGroup>
                <InputGroup.Text>
                  <i className="bi bi-search"></i>
                </InputGroup.Text>
                <Form.Control
                  placeholder="Search notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </div>
            <div className="col-md-8 d-flex justify-content-md-end mt-3 mt-md-0">
              <Dropdown className="me-2">
                <Dropdown.Toggle variant="outline-secondary" id="filter-dropdown" size="sm">
                  {filter === 'all' ? 'All' : filter === 'unread' ? 'Unread' : 'Read'}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item active={filter === 'all'} onClick={() => setFilter('all')}>
                    All
                  </Dropdown.Item>
                  <Dropdown.Item active={filter === 'unread'} onClick={() => setFilter('unread')}>
                    Unread
                  </Dropdown.Item>
                  <Dropdown.Item active={filter === 'read'} onClick={() => setFilter('read')}>
                    Read
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              <Dropdown>
                <Dropdown.Toggle variant="outline-secondary" id="sort-dropdown" size="sm">
                  Sort: {sortBy === 'newest' ? 'Newest First' : 'Oldest First'}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item active={sortBy === 'newest'} onClick={() => setSortBy('newest')}>
                    Newest First
                  </Dropdown.Item>
                  <Dropdown.Item active={sortBy === 'oldest'} onClick={() => setSortBy('oldest')}>
                    Oldest First
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>

          {loading ? (
            <div className="text-center p-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading notifications...</p>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="text-center p-5">
              <i className="bi bi-bell-slash fs-1 text-muted mb-3"></i>
              <h5>No notifications found</h5>
              <p className="text-muted">
                {searchTerm ? 'Try a different search term' : 'You have no notifications'}
              </p>
            </div>
          ) : (
            <ListGroup>
              {filteredNotifications.map((notification) => (
                <NotificationItem 
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={handleMarkAsRead}
                  onDelete={handleDelete}
                />
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onMarkAsRead, onDelete }) => {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'info':
        return <i className="bi bi-info-circle text-info fs-4"></i>;
      case 'success':
        return <i className="bi bi-check-circle text-success fs-4"></i>;
      case 'warning':
        return <i className="bi bi-exclamation-triangle text-warning fs-4"></i>;
      case 'error':
        return <i className="bi bi-x-circle text-danger fs-4"></i>;
      default:
        return <i className="bi bi-bell text-primary fs-4"></i>;
    }
  };

  return (
    <ListGroup.Item className={`py-3 ${!notification.isRead ? 'bg-light' : ''}`}>
      <div className="d-flex">
        <div className="me-3">
          {getNotificationIcon(notification.type)}
        </div>
        <div className="flex-grow-1">
          <div className="d-flex justify-content-between align-items-start mb-1">
            <h6 className="mb-0 fw-bold">{notification.title}</h6>
            <div>
              {!notification.isRead && (
                <Button 
                  variant="outline-primary" 
                  size="sm"
                  className="me-2"
                  onClick={() => onMarkAsRead(notification.id)}
                >
                  Mark as Read
                </Button>
              )}
              <Button 
                variant="outline-danger" 
                size="sm"
                onClick={() => onDelete(notification.id)}
              >
                <i className="bi bi-trash"></i>
              </Button>
            </div>
          </div>
          <p className="mb-1">{notification.message}</p>
          <div className="d-flex justify-content-between align-items-center text-muted small">
            <div>
              {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
              <span className="ms-2 text-secondary">
                ({format(new Date(notification.createdAt), 'MMM d, yyyy h:mm a')})
              </span>
            </div>
            {notification.link && (
              <a href={notification.link} className="text-decoration-none">
                View Details <i className="bi bi-arrow-right"></i>
              </a>
            )}
          </div>
        </div>
      </div>
    </ListGroup.Item>
  );
};

export default Notifications; 