# from jose import jwt
# from datetime import datetime, timedelta

# SECRET_KEY = "supersecretkey"
# ALGORITHM = "HS256"


# def create_token(data: dict):

#     payload = data.copy()

#     expire = datetime.utcnow() + timedelta(hours=24)

#     payload.update({"exp": expire})

#     token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

#     return token











from datetime import datetime, timedelta
from jose import JWTError, jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

SECRET_KEY = "secretkey123"
ALGORITHM = "HS256"

security = HTTPBearer()


def create_token(data: dict):
    payload = data.copy()

    expire = datetime.utcnow() + timedelta(hours=24)

    payload.update({"exp": expire})

    token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

    return token


def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):

    token = credentials.credentials

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload

    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")