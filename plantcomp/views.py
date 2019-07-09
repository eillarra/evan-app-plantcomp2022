import os
import requests

from flask import render_template, send_from_directory

from plantcomp import app, cache


def get_evan_response():
    evan_url = os.environ.get('EVAN_URL', 'https://evan.ugent.be/api/v1/events/plantcomp2020/')
    res = requests.get(evan_url)
    return res.json()


@app.route('/favicon.ico')
def favicon():
    return send_from_directory(os.path.join(app.root_path, 'static'), 'favicon.ico')


@app.route('/')
@cache.cached(timeout=60)
def homepage():
    res = get_evan_response()
    return render_template('pages/onepage.html', evan=res)
