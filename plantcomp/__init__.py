import os

from flask import Flask
from flask_assets import Environment, Bundle
from flask_caching import Cache


app = Flask(__name__, static_url_path='/static')

app.config.update(
    SECRET_KEY=os.environ.get('FLASK_SECRET_KEY', 'FLASK_SECRET_KEY'),
)

if 'REDIS_URL' in os.environ:
    app.config['DEBUG'] = False
    CACHE_CONFIG = {
        'CACHE_TYPE': 'redis',
        'CACHE_REDIS_URL': os.environ.get('REDIS_URL'),
        'CACHE_DEFAULT_TIMEOUT': 60 * 60 * 24 * 365,  # year in seconds
    }
else:
    app.config['DEBUG'] = True
    CACHE_CONFIG = {'CACHE_TYPE': 'null'}


cache = Cache(app, config=CACHE_CONFIG)


# assets
assets = Environment(app)
assets.url = app.static_url_path
assets.register('base_css', Bundle('scss/base.scss', filters='pyscss', output='css/base.css'))


# Jinja2 filters
import plantcomp.filters  # noqa


# views
import plantcomp.views  # noqa
