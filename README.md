# Cal AI Nutrition Dashboard

A modern, mobile-first web dashboard to complement your Telegram-based Nutrition Assistant workflow built with n8n.

![Dashboard Preview](https://via.placeholder.com/800x400?text=Cal+AI+Dashboard+Preview)

## Features

### 📊 Dashboard
- **Circular Progress Rings**: Visual tracking of daily calories and protein goals
- **Real-time Updates**: Synced data from Google Sheets
- **Macro Tracking**: Carbs and fats monitoring with progress bars
- **Remaining Budget**: Quick view of daily remaining allowances

### 🍽️ Meal Management
- **Meal Gallery**: Browse all logged meals in a responsive grid
- **Filter Options**: Filter by today, this week, or all time
- **Quick Edit**: Tap any meal to modify nutritional values
- **Visual Timeline**: See your eating pattern throughout the day

### 📈 Analytics
- **Weekly Overview**: Day-by-day calorie visualization
- **Calorie Trend Chart**: Bar chart showing consumption patterns
- **Macro Distribution**: Interactive pie chart for protein/carbs/fats
- **Goal Achievement**: Track success rates for calorie and protein goals

### ⚙️ Settings
- **Profile Management**: View and edit user information
- **Goal Customization**: Set daily calorie and protein targets
- **Quick Presets**: Choose from Cut/Maintian/Bulk presets
- **Integration Status**: Monitor connection to Telegram, Google Sheets, and Gemini AI

## Getting Started

### Prerequisites

- A running n8n instance with your Cal AI workflow
- Google Sheets connected to your n8n workflow
- Chart.js (included locally)

### Installation

1. Clone or download this repository
2. Open `index.html` in a web browser
3. The dashboard will load with sample data

### Connecting to Your n8n Workflow

To connect this dashboard to your actual n8n workflow, you'll need to create a webhook endpoint in n8n that exposes your Google Sheets data.

#### Option 1: Direct Google Sheets API (Recommended)

1. Create a new n8n workflow
2. Add a "Google Sheets" node to read your data
3. Connect it to a Webhook node
4. Configure the webhook to return JSON data

Example n8n JSON Output structure:
```json
{
  "meals": [
    {
      "id": 1,
      "title": "Chicken Breast with Rice",
      "time": "08:30 AM",
      "date": "2025-01-05",
      "calories": 485,
      "protein": 42,
      "carbs": 55,
      "fats": 8,
      "image": "https://..."
    }
  ],
  "user": {
    "name": "John Silva",
    "goals": {
      "calories": 2000,
      "protein": 150
    }
  }
}
```

#### Option 2: Use the existing workflow

Your existing n8n workflow already has all the necessary data. You can:

1. Add a new Webhook node to your workflow
2. Configure it to return the current day's meals
3. Point the dashboard to this webhook URL

### API Endpoints Needed

The dashboard expects these endpoints:

1. **GET /today-data**: Returns today's meal totals and individual meals
2. **POST /update-meal**: Updates a meal's nutritional values
3. **POST /delete-meal**: Removes a meal entry
4. **POST /update-goals**: Updates user's daily goals

## Project Structure

```
cal-ai-dashboard/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling (mobile-first)
├── app.js          # Application logic and data management
├── chart.min.js    # Chart.js library (local)
└── README.md       # This file
```

## Design System

### Colors
- **Primary**: `#10B981` (Emerald Green)
- **Secondary**: `#3B82F6` (Royal Blue)
- **Warning**: `#F59E0B` (Amber)
- **Danger**: `#EF4444` (Red)

### Typography
- **Headings & Body**: Inter
- **Data & Numbers**: JetBrains Mono

### Responsive Design
- **Mobile**: < 768px (Single column, bottom nav)
- **Tablet**: 768px - 1024px (Two column layout)
- **Desktop**: > 1024px (Full dashboard with sidebar)

## Customization

### Modifying Goals
The dashboard uses localStorage to persist goals. To change defaults:
```javascript
// In app.js
const AppState = {
    goals: {
        calories: 2000,  // Change default
        protein: 150     // Change default
    }
};
```

### Adding New Charts
The dashboard uses Chart.js. Add new visualizations in `initializeCharts()`:
```javascript
new Chart(ctx, {
    type: 'bar', // or 'line', 'pie', etc.
    data: { /* your data */ },
    options: { /* your options */ }
});
```

### Styling
All styles are in `styles.css`. Key CSS variables are defined at the top for easy customization.

## Integration with n8n

### Webhook Configuration

Add these webhooks to your n8n workflow:

#### 1. Get Today's Data
```javascript
// Code node to format response
const today = new Date().toISOString().split('T')[0];
const meals = $('Google Sheets').all().filter(item => 
    item.json.Date === today
);

return {
    json: {
        meals: meals.map(item => ({
            id: item.json.id,
            title: item.json.Meal_description,
            calories: item.json.Calories,
            protein: item.json.Proteins,
            carbs: item.json.Carbs,
            fats: item.json.Fats,
            time: item.json.Time || '12:00',
            image: item.json.Image_URL || ''
        })),
        totals: {
            calories: meals.reduce((sum, m) => sum + m.json.Calories, 0),
            protein: meals.reduce((sum, m) => sum + m.json.Proteins, 0)
        }
    }
};
```

#### 2. Update Meal
Use the Google Sheets node with "Update" operation triggered by the webhook.

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

MIT License - feel free to use and modify for your projects.

## Author

Created by MiniMax Agent

## Support

For issues or questions about:
- **Dashboard UI**: Open an issue in this repository
- **n8n Workflow**: Contact John Silva (johnsilva11031@gmail.com)
