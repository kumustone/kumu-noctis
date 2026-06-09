import os
import sys
from typing import List, Dict, Tuple, Optional

# --- Global Constants ---
VERSION: str = "1.0.0"
DEBUG: bool = True

# --- Custom Exception ---
class ConfigError(Exception):
    pass

# --- Decorator Example ---
def log_call(func):
    def wrapper(*args, **kwargs):
        if DEBUG:
            print(f"[DEBUG] Calling {func.__name__} with args={args}, kwargs={kwargs}")
        return func(*args, **kwargs)
    return wrapper

# --- Utility Functions ---
@log_call
def read_file(path: str) -> Optional[str]:
    if not os.path.exists(path):
        raise FileNotFoundError(f"File not found: {path}")
    with open(path, 'r', encoding='utf-8') as f:
        return f.read()

@log_call
def parse_config(content: str) -> Dict[str, str]:
    config = {}
    for line in content.splitlines():
        if '=' in line:
            key, value = line.split('=', 1)
            config[key.strip()] = value.strip()
    return config

# --- Core Class ---
class Application:
    config: Dict[str, str] = {}

    def __init__(self, name: str):
        self.name = name
        self.status = "initialized"

    def load_config(self, path: str) -> None:
        try:
            content = read_file(path)
            if content is None:
                raise ConfigError("Empty config file")
            self.config = parse_config(content)
        except Exception as e:
            print(f"[ERROR] Failed to load config: {e}")
            self.status = "error"

    def run(self) -> None:
        if self.status != "initialized":
            print(f"[WARN] Cannot run app in status: {self.status}")
            return
        print(f"[INFO] Running '{self.name}' with config: {self.config}")
        self.status = "running"

    @classmethod
    def version(cls) -> str:
        return VERSION

    @staticmethod
    def is_supported(platform: str) -> bool:
        return platform in {"linux", "darwin", "windows"}

# --- Main Execution ---
if __name__ == "__main__":
    app = Application("ColorStyleDemo")
    config_path = sys.argv[1] if len(sys.argv) > 1 else "config.txt"
    app.load_config(config_path)
    app.run()
    print(f"App Version: {Application.version()}")
    print("Platform supported:", Application.is_supported(sys.platform))