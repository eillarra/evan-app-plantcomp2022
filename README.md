This website uses [Flask](http://flask.pocoo.org/).

Application dependencies
------------------------
The application uses [Pipenv](https://docs.pipenv.org/#install-pipenv-today) to manage Python packages.
While in development, you will need to install all dependencies:

    $ pipenv install --dev
    $ pipenv shell

Running the server
------------------
    $ python runserver.py

Style guide
-----------
Tab size is 4 **spaces**. Maximum line length is 120. Furthermore your code has to validate against pyflakes.
It is recommended to use [flake8](https://pypi.python.org/pypi/flake8) which combines all the checks.
