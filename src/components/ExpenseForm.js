import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Form, Row, Col, Button, Spinner } from 'react-bootstrap';

function ExpenseForm({ expenses, categories, onSubmit, mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
  });

  useEffect(() => {
    if (mode === 'edit' && id && expenses) {
      const expense = expenses.find((e) => e.id === parseInt(id));
      if (expense) {
        setFormData({
          title: expense.title,
          amount: expense.amount.toString(),
          category: expense.category,
          date: expense.date,
          description: expense.description || '',
        });
      }
    }
  }, [mode, id, expenses]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const expenseData = {
      ...formData,
      amount: parseFloat(formData.amount),
    };

    let success;
    if (mode === 'edit') {
      success = await onSubmit(parseInt(id), expenseData);
    } else {
      success = await onSubmit(expenseData);
    }

    setLoading(false);

    if (success) {
      if (mode === 'add') {
        setFormData({
          title: '',
          amount: '',
          category: '',
          date: new Date().toISOString().split('T')[0],
          description: '',
        });
      }
      navigate('/expenses');
    }
  };

  return (
    <div className="fade-in">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">
          {mode === 'edit' ? '✏️ Edit Expense' : '➕ Add New Expense'}
        </h2>
        <p className="text-muted mb-0">
          {mode === 'edit'
            ? 'Update the details of your expense'
            : 'Record a new expense to track your spending'}
        </p>
      </div>

      <Card>
        <Card.Body className="p-4">
          <Form onSubmit={handleSubmit}>
            <Row className="g-4">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Expense Title *</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., Grocery Shopping, Uber Ride"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Amount ($) *</Form.Label>
                  <Form.Control
                    type="number"
                    name="amount"
                    step="0.01"
                    min="0.01"
                    required
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Category *</Form.Label>
                  <Form.Select
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.icon} {cat.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Date *</Form.Label>
                  <Form.Control
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col xs={12}>
                <Form.Group>
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="description"
                    rows={3}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Add any additional details about this expense (optional)"
                  />
                </Form.Group>
              </Col>

              <Col xs={12} className="d-flex gap-3 justify-content-end">
                <Button
                  variant="outline-secondary"
                  onClick={() => navigate('/expenses')}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button variant="primary" type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Spinner animation="border" size="sm" className="me-2" />
                      {mode === 'edit' ? 'Updating...' : 'Adding...'}
                    </>
                  ) : mode === 'edit' ? (
                    'Update Expense'
                  ) : (
                    'Add Expense'
                  )}
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default ExpenseForm;

