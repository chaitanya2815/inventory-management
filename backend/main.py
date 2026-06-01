# backend/main.py
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from backend.database import engine, get_db
from backend import models, schemas

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

@app.post("/orders/", response_model=schemas.OrderResponse)
def create_order(order: schemas.OrderCreate, db: Session = Depends(get_db)):
    # 1. Fetch the product
    product = db.query(models.Product).filter(models.Product.id == order.product_id).first()
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
        
    # 2. Inventory Validation (Business Rule)
    if product.stock < order.quantity:
        raise HTTPException(status_code=400, detail="Insufficient stock")
        
    # 3. Create the order
    new_order = models.Order(
        customer_id=order.customer_id,
        product_id=order.product_id,
        quantity=order.quantity
    )  
    # 4. Automatic Stock Reduction (Business Rule)
    product.stock -= order.quantity
    db.add(new_order)
    db.commit()
    db.refresh(new_order)   
    return new_order


@app.post("/products/", response_model=schemas.ProductResponse)
def create_product(product: schemas.ProductCreate, db: Session = Depends(get_db)):
    db_product = models.Product(
        name=product.name,
        sku=product.sku,
        price=product.price,
        stock=product.stock
    )
    db.add(db_product)
    try:
        db.commit()
        db.refresh(db_product)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="SKU must be unique")
    return db_product


@app.get("/products/", response_model=list[schemas.ProductResponse])
def read_products(db: Session = Depends(get_db)):
    return db.query(models.Product).all()


@app.post("/customers/", response_model=schemas.CustomerResponse)
def create_customer(customer: schemas.CustomerCreate, db: Session = Depends(get_db)):
    db_customer = models.Customer(
        name=customer.name,
        email=customer.email
    )
    db.add(db_customer)
    try:
        db.commit()
        db.refresh(db_customer)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="Email must be unique")
    return db_customer


@app.get("/customers/", response_model=list[schemas.CustomerResponse])
def read_customers(db: Session = Depends(get_db)):
    return db.query(models.Customer).all()