import os
from functools import lru_cache
from typing import Optional

from supabase import create_client, Client


@lru_cache(maxsize=1)
def get_supabase() -> Optional[Client]:
    """Retorna um cliente Supabase usando a service_role key (ignora o RLS).

    Use SOMENTE no backend. Retorna None se as variáveis não estiverem
    configuradas, para que a aplicação continue funcionando sem persistência.
    """
    url = os.getenv("SUPABASE_URL", "").strip()
    key = os.getenv("SUPABASE_SERVICE_KEY", "").strip()

    if not url or not key:
        return None

    return create_client(url, key)