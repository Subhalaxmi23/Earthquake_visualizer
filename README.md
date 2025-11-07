# 🌍 Earthquake Visualiser

An interactive, real-time earthquake visualization application built for geography students and researchers. This application displays recent seismic activity from around the world using data from the USGS Earthquake API.

## ✨ Features

- **Interactive Map**: Real-time visualization of earthquakes on a world map using Leaflet
- **Color-Coded Markers**: Earthquakes are color-coded by magnitude for easy identification
- **Detailed Information**: Click on any earthquake to view detailed information including:
  - Magnitude
  - Location
  - Depth
  - Timestamp
  - Direct link to USGS details
- **Advanced Filtering**: 
  - Filter by magnitude range (min/max)
  - Search by location name
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Auto-Refresh**: Automatically updates every 5 minutes with the latest data
- **Modern UI**: Beautiful gradient design with smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd Earthquake_visualiser
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🛠️ Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React-Leaflet** - React wrapper for Leaflet maps
- **Leaflet** - Interactive mapping library
- **USGS Earthquake API** - Data source for earthquake information

## 📊 Magnitude Scale

The application uses a color-coded system to represent earthquake magnitudes:

- 🔴 **Dark Red** (7.0+): Major earthquakes
- 🟠 **Orange Red** (6.0-6.9): Strong earthquakes
- 🟡 **Dark Orange** (5.0-5.9): Moderate earthquakes
- 🟨 **Gold** (4.0-4.9): Light earthquakes
- 🟢 **Green Yellow** (3.0-3.9): Minor earthquakes
- 🟢 **Lime Green** (<3.0): Very minor earthquakes

## 🎯 Usage

1. **View Earthquakes**: The map automatically loads and displays all earthquakes from the last 24 hours
2. **Filter Data**: Click the "Filters" button in the sidebar to:
   - Search for specific locations
   - Adjust magnitude range using sliders
3. **Explore Details**: Click on any earthquake marker or list item to:
   - View detailed information in a popup
   - Automatically center the map on that location
4. **Refresh Data**: Click the refresh button (🔄) in the header to manually update the data

## 📱 Responsive Design

The application is fully responsive and adapts to different screen sizes:
- **Desktop**: Side-by-side layout with map and list
- **Tablet/Mobile**: Stacked layout for optimal viewing

## 🔗 API Information

This application uses the [USGS Earthquake API](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php):
- Endpoint: `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson`
- Updates: Every 5 minutes
- Data Format: GeoJSON

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.

---

**Built with ❤️ for geography students and earthquake researchers**

