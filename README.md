# Expense Tracker Application

A responsive expense tracking web application built with **React.js** and **JSON Server**. Record, categorize, and manage daily expenses efficiently with a modern Bootstrap-based interface.

## Features

- **Dashboard Overview**: Visual summary of total expenses and category-wise breakdown
- **Add/Edit Expenses**: Create and modify expense records with title, amount, category, date, and description
- **Search & Filter**: Search by title, category, or description; filter by category; sort by date or amount
- **Category Management**: Pre-defined categories (Food, Transport, Shopping, Bills, Entertainment, Others) with color coding
- **Responsive Design**: Mobile-friendly Bootstrap interface that works on all screen sizes
- **Toast Notifications**: User-friendly feedback for all actions
- **Real-time Updates**: Instant UI updates when adding, editing, or deleting expenses

## Tech Stack

- **Frontend**: React.js 18, React Bootstrap, React Router DOM
- **Backend**: JSON Server (REST API)
- **Styling**: Bootstrap 5, Custom CSS with gradients and animations
- **Icons**: Emoji icons for categories

## Project Structure

```
expense-tracker/
├── package.json          # Dependencies and scripts
├── db.json               # JSON Server database
├── README.md             # This file
├── public/
│   └── index.html        # HTML template
└── src/
    ├── index.js          # React entry point
    ├── App.js            # Main app component with routing
    ├── index.css         # Global styles and custom CSS
    ├── services/
    │   └── api.js        # API service layer
    └── components/
        ├── Navbar.js           # Navigation bar
        ├── ExpenseSummary.js   # Dashboard with stats
        ├── ExpenseList.js      # Expense listing with filters
        └── ExpenseForm.js      # Add/Edit expense form
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the JSON Server (backend API):
```bash
npx json-server --watch db.json --port 3001
```

3. Start the React app (in a new terminal):
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Default Data

The application comes with 5 sample expenses pre-loaded in `db.json`:
- Grocery Shopping ($125.50)
- Uber Ride ($24.00)
- Netflix Subscription ($15.99)
- Electric Bill ($145.00)
- New Sneakers ($89.99)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/expenses` | Get all expenses |
| GET | `/categories` | Get all categories |
| POST | `/expenses` | Create new expense |
| PUT | `/expenses/:id` | Update expense |
| DELETE | `/expenses/:id` | Delete expense |

## Available Scripts

- `npm start` - Start React development server
- `npm run server` - Start JSON Server only
- `npm run dev` - Start both React and JSON Server concurrently
- `npm run build` - Build for production

## Customization

### Adding New Categories

Edit `db.json` to add new categories:
```json
{
  "id": 7,
  "name": "Health",
  "color": "#e74c3c",
  "icon": "💊"
}
```

### Changing the API Port

Update the `API_URL` in `src/services/api.js` if you change the JSON Server port.

## License

MIT License - feel free to use this project for personal or commercial purposes.

