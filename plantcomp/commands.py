import click

from plantcomp.extensions import cache


@click.command("clear_cache")
def clear_cache():
    """Empties application’s cache."""
    cache.clear()
