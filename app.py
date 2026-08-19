from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

sales = []
purchases = []

@app.route('/addsale', methods=['POST'])
def addsale():
    data = request.get_json()
    sale = {
        'date': data.get('date'),
        'product': data.get('product'),
        'quantity': data.get('quantity'),
        'price': data.get('price')
    }
    sales.append(sale)
    return jsonify({
        'message': 'Sale added successfully!',
        'sales': sales
    })

@app.route('/addpurchase', methods=['POST'])
def addpurchase():
    data = request.get_json()
    purchase = {
        'date': data.get('date'),
        'product': data.get('product'),
        'quantity': data.get('quantity'),
        'price': data.get('price')
    }
    purchases.append(purchase)
    return jsonify({
        'message': 'Purchase added successfully!',
        'purchases': purchases
    })

@app.route('/getsales', methods=['GET'])
def getsales():
    return jsonify(sales)

@app.route('/getpurchases', methods=['GET'])
def getpurchases():
    return jsonify(purchases)

if __name__ == '__main__':
    app.run(debug=True)
