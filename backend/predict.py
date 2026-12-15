import joblib
import numpy as np

lr = joblib.load("backend/models/logistic_regression.pkl")
dt = joblib.load("backend/models/decision_tree.pkl")
scaler = joblib.load("backend/models/scaler.pkl")
#print(lr.n_features_in_)
#print(dt.n_features_in_)
#print(scaler.n_features_in_)
#print(lr.classes_)

def predict_fraud(features):

    features=np.array(features).reshape(1, -1)
    scaled_features = scaler.transform(features)
    lr_prediction = lr.predict(scaled_features) 
    dt_prediction = dt.predict(scaled_features)

    return {
        "Logistic Regression": int(lr_prediction[0]),
        "Decision Tree": int(dt_prediction[0])
    }



sample = np.zeros(30)

print(predict_fraud(sample))

