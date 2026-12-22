"""Backend entry point.

The existing application remains in ``app``. This module exposes it through
consistent backend package entry-point naming.
"""

from app.main import app

__all__ = ["app"]
