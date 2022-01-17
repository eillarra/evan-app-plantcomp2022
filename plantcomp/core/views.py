import os

from flask import Blueprint, render_template, send_from_directory

from plantcomp.extensions import cache


core: Blueprint = Blueprint("core", __name__, static_folder="static", template_folder="templates")


@core.route("/")
@cache.cached()
def onepage():
    return render_template("core/onepage.html")


@core.route("/favicon.ico")
def favicon():
    return send_from_directory(os.path.join(core.root_path, "static"), "favicon.ico")
