import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container, Toast, ToastContainer } from 'react-bootstrap';
import Navbar from './components/Navbar';
import ExpenseSummary from './components/ExpenseSummary';
import ExpenseList from './components/ExpenseList';
import ExpenseForm from './components/ExpenseForm';
import apiService from './services/api';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '', variant: 'success' });

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [expensesData, categoriesData] = await Promise.all([
        apiService.getExpenses(),
        apiService.getCategories(),
      ]);
      setExpenses(expensesData);
      setCategories(categoriesData);
    } catch (error) {
      showToast('Error loading data: ' + error.message, 'danger');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const showToast = (message, variant = 'success') => {
    setToast({ show: true, message, variant });
    setTimeout(() => setToast({ show: false, message: '', variant: 'success' }), 3000);
  };

  const handleAddExpense = async (expense) => {
    try {
      const newExpense = await apiService.createExpense(expense);
      setExpenses((prev) => [...prev, newExpense]);
      showToast('Expense added successfully!');
      return true;
    } catch (error) {
      showToast('Error adding expense: ' + error.message, 'danger');
      return false;
    }
  };

  const handleUpdateExpense = async (id, expense) => {
    try {
      const updated = await apiService.updateExpense(id, expense);
      setExpenses((prev) => prev.map((e) => (e.id === id ? updated : e)));
      showToast('Expense updated successfully!');
      return true;
    } catch (error) {
      showToast('Error updating expense: ' + error.message, 'danger');
      return false;
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await apiService.deleteExpense(id);
      setExpenses((prev) => prev.filter((e) => e.id !== id));
      showToast('Expense deleted successfully!');
    } catch (error) {
      showToast('Error deleting expense: ' + error.message, 'danger');
    }
  };

  return (
    <Router>
      <div className="min-vh-100 bg-light">
        <Navbar expenseCount={expenses.length} />
        
        <Container className="py-4">
          <Routes>
            <Route
              path="/"
              element={
                <ExpenseSummary
                  expenses={expenses}
                  categories={categories}
                  loading={loading}
                />
              }
            />
            <Route
              path="/expenses"
              element={
                <ExpenseList
                  expenses={expenses}
                  categories={categories}
                  loading={loading}
                  onDelete={handleDeleteExpense}
                  onUpdate={handleUpdateExpense}
                />
              }
            />
            <Route
              path="/add"
              element={
                <ExpenseForm
                  categories={categories}
                  onSubmit={handleAddExpense}
                  mode="add"
                />
              }
            />
            <Route
              path="/edit/:id"
              element={
                <ExpenseForm
                  expenses={expenses}
                  categories={categories}
                  onSubmit={handleUpdateExpense}
                  mode="edit"
                />
              }
            />
          </Routes>
        </Container>

        <ToastContainer position="top-end" className="p-3">
          <Toast
            show={toast.show}
            onClose={() => setToast({ ...toast, show: false })}
            bg={toast.variant}
            delay={3000}
            autohide
          >
            <Toast.Body className="text-white">{toast.message}</Toast.Body>
          </Toast>
        </ToastContainer>
      </div>
    </Router>
  );
}

export default App;

