from flask import Flask, jsonify

app = Flask(__name__)

fruits = [
    {'id': 1, 'name': 'Apple', 'price': 2.0},
    {'id': 2, 'name': 'Banana', 'price': 1.5},
    {'id': 3, 'name': 'Mango', 'price': 3.0},
]

@app.route('/api/fruits')
def get_fruits():
    return jsonify(fruits)

if __name__ == '__main__':
    app.run(debug=True)