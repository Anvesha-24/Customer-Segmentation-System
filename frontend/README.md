# Customer Segmentation System

A web-based Customer Segmentation System using Machine Learning for clustering customers based on their behavior.

## Features

- Upload customer dataset (CSV)
- Perform customer segmentation using K-Means clustering
- Visualize customer segments
- Frontend built with React
- Backend built with FastAPI

## Tech Stack

- **Frontend:** React.js, HTML, CSS, JavaScript  
- **Backend:** FastAPI, Python  
- **Data Processing:** Pandas, NumPy, scikit-learn  
- **Visualization:** Matplotlib, Seaborn  
- **Version Control:** Git & GitHub

## Project Structure
Customer-Segmentation-System/
├── backend/ # FastAPI backend
├── frontend/ # React frontend


## Installation

### 1. Clone the repository
```bash
git clone https://github.com/Anvesha-24/Customer-Segmentation-System.git
cd Customer-Segmentation-System
```

### 2. Backend setup
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
npm start
```

## License MIT License
