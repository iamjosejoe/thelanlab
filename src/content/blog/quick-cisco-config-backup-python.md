---
title: 'Quick Cisco Config Backups with Netmiko'
description: 'A starter template post showing code highlighting, copy buttons, and a simple Netmiko backup script.'
pubDate: 2026-12-21
category: 'Automation'
tags: ['cisco', 'python', 'netmiko', 'automation']
---

*(Starter example post—edit or delete this file in `src/content/blog/` once you publish your first real lab write-up.)*

Backing up running configs before making changes is one of the easiest wins in network automation. Here is a minimal Python example using **Netmiko** and environment variables so credentials stay out of your script:

```python
from datetime import date
from pathlib import Path
import os

from netmiko import ConnectHandler

device = {
    "device_type": "cisco_ios",
    "host": "192.0.2.10",
    "username": os.environ["NET_USER"],
    "password": os.environ["NET_PASS"],
}

with ConnectHandler(**device) as conn:
    output = conn.send_command("show running-config")

backup_dir = Path("backups")
backup_dir.mkdir(exist_ok=True)
out_file = backup_dir / f"{device['host']}-{date.today().isoformat()}.cfg"
out_file.write_text(output, encoding="utf-8")

print(f"Saved backup to {out_file}")
```

### Quick check

Hover over the code block above to test the **Copy** button, and switch between light and dark mode in the header to verify both syntax themes look sharp.

```text
$ python backup.py
Saved backup to backups/192.0.2.10-2026-12-22.cfg
```

Next step when you expand this in your lab: loop over an inventory file (YAML or CSV), add `try/except` handling for unreachable hosts, and log timestamps per device.
