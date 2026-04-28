import React, { useMemo } from 'react';
import { Row, Col, Card, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ExpenseSummary({ expenses, categories, loading }) {
  const stats = useMemo(() => {
    const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    
    const categoryTotals = {};
    expenses.forEach((e) => {
      categoryTotals[e.category] = (categoryTotals[e.category] || 0) + Number(e.amount);
    });

    const recentExpenses = [...expenses]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    return { total, categoryTotals, recentExpenses };
  }, [expenses]);

  const getCategoryColor = (categoryName) => {
    const category = categories.find((c) => c.name === categoryName);
    return category?.color || '#6c757d';
  };

  const getCategoryIcon = (categoryName) => {
    const category = categories.find((c) => c.name === categoryName);
    return category?.icon || '📦';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted">Loading your expenses...</p>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Dashboard</h2>
          <p className="text-muted mb-0">Overview of your spending</p>
        </div>
        <Link to="/add" className="btn btn-primary">
          + Add Expense
        </Link>
      </div>

      {/* Total Summary Card */}
      <Row className="mb-4">
        <Col>
          <div className="summary-card total">
            <div className="summary-icon">💳</div>
            <div className="summary-amount">{formatCurrency(stats.total)}</div>
            <div className="summary-label">Total Expenses</div>
          </div>
        </Col>
      </Row>

      {/* Category Summary Cards */}
      <h5 className="fw-bold mb-3">Spending by Category</h5>
      <Row className="mb-4">
        {categories.map((category) => {
          const amount = stats.categoryTotals[category.name] || 0;
          const percentage = stats.total > 0 ? ((amount / stats.total) * 100).toFixed(1) : 0;
          
          return (
            <Col key={category.id} xs={6} md={4} lg={3} className="mb-3">
              <div className="summary-card" style={{ background: category.color }}>
                <div className="summary-icon">{category.icon}</div>
                <div className="summary-amount">{formatCurrency(amount)}</div>
                <div className="summary-label">{category.name}</div>
                <div className="summary-label mt-1">{percentage}%</div>
              </div>
            </Col>
          );
        })}
      </Row>

      {/* Recent Expenses */}
      <Card>
        <Card.Header className="d-flex justify-content-between align-items-center">
          <span className="fw-bold">Recent Expenses</span>
          <Link to="/expenses" className="btn btn-sm btn-outline-primary">
            View All
          </Link>
        </Card.Header>
        <Card.Body>
          {stats.recentExpenses.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📭</div>
              <p className="text-muted">No expenses yet. Start by adding one!</p>
              <Link to="/add" className="btn btn-primary">
                Add First Expense
              </Link>
            </div>
          ) : (
            stats.recentExpenses.map((expense) => (
              <div key={expense.id} className="expense-item">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <div className="expense-title">{expense.title}</div>
                    <span
                      className="expense-category-badge"
                      style={{
                        backgroundColor: getCategoryColor(expense.category) + '20',
                        color: getCategoryColor(expense.category),
                      }}
                    >
                      {getCategoryIcon(expense.category)} {expense.category}
                    </span>
                    <div className="expense-date mt-1">
                      {new Date(expense.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                  <div className="expense-amount">-{formatCurrency(expense.amount)}</div>
                </div>
              </div>
            ))
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

export default ExpenseSummary;

