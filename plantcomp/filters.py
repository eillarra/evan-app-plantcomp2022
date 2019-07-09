from commonmark import commonmark as marked
from plantcomp import app


@app.template_filter('marked')
def reverse_filter(text):
    return marked(text)
