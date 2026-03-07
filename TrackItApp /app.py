from flask import Flask, render_template


app = Flask(__name__)

@app.get("/")
def index():
    return render_template("index.html")

@app.get("/choose-fish")
def choose_fish():
    return render_template("choose_fish.html")

@app.get("/timer")
def timer():
    return render_template("timer.html")

if __name__ == "__main__":
    app.run(debug=True)

