import os
import requests

from flask import render_template, send_from_directory
from itertools import groupby

from plantcomp import app, cache


def get_evan_response():
    evan_url = os.environ.get('EVAN_URL', 'https://evan.ugent.be/api/v1/events/plantcomp2020/')
    contents_url = f'{evan_url}contents/'

    res = requests.get(evan_url).json()
    res['tracks'] = {track['id']: track for track in res['tracks']}

    return {
        'sessions': groupby(res.pop('sessions', []), lambda x: x['date']),
        'contents': {content['key']: content for content in requests.get(contents_url).json()},
        'event': res,
    }


@app.route('/favicon.ico')
def favicon():
    return send_from_directory(os.path.join(app.root_path, 'static'), 'favicon.ico')


@app.route('/')
@cache.cached(timeout=60)
def homepage():
    return render_template('pages/onepage.html', **get_evan_response())
