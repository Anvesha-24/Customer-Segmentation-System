from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
from fastapi.middleware.cors import CORSMiddleware

#load the trained model and scaler
model=joblib.load("kmeans_model.joblib")
scaler=joblib.load("scaler.joblib")

app=FastAPI(title="Customer Segmentation API")

#allow frontend to access this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#define request body
class Customer(BaseModel):
    AnnualIncome:float
    SpendingScore:float
    
@app.get("/")
def read_root():
    return {"message":"Customer Segmentation API is running."}   

@app.post("/predict")
def predict_cluster(customer:Customer):
    #convert input to numpy array
    data=np.array([[customer.AnnualIncome,customer.SpendingScore]])
    
    #scale input
    data_scaled=scaler.transform(data)
    
    #predict cluster
    cluster=model.predict(data_scaled)[0]
    
    return {"cluster":int(cluster)}