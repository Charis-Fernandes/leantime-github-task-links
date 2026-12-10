# leantime-github-task-links
Automatically link GitHub commit task IDs to Leantime tickets.


# HorizonView - GitHub Leantime Task Links

A lightweight userscript that automatically converts GitHub commit references
such as `#448`, `#464 #463`, and `#445` into direct Leantime ticket links.

## What it does

When viewing the HorizonView CRM repository on GitHub, the script:

- Detects task references containing `#` followed by a number.
- Supports multiple task references in one commit.
- Adds clickable Leantime links beside commit messages.
- Opens the exact corresponding Leantime ticket in a new tab.
- Works on commit history and individual commit pages.

## Example

Commit message:

`PO and GRN fixes #445 #446`

Generated links:

- Leantime #445
- Leantime #446

## Installation

### Safari (macOS)

1. Install Userscripts:
   https://apps.apple.com/app/userscripts/id1463298887

2. Enable Userscripts under Safari > Settings > Extensions.

3. Allow access to github.com.

4. Open this installation link in Safari:
   https://raw.githubusercontent.com/NextHorizonView/leantime-github-task-links/main/leantime-links.user.js

5. Click the Userscripts extension and accept the installation prompt.

6. Refresh GitHub.

### Google Chrome

1. Install Tampermonkey:
   https://www.tampermonkey.net/

2. Open the installation link:
   https://raw.githubusercontent.com/NextHorizonView/leantime-github-task-links/main/leantime-links.user.js

3. Confirm installation in Tampermonkey.

4. Make sure the extension is enabled and has access to github.com.

5. Refresh GitHub.

### Microsoft Edge

1. Install Tampermonkey from the Edge Add-ons store.

2. Open the installation link:
   https://raw.githubusercontent.com/NextHorizonView/leantime-github-task-links/main/leantime-links.user.js

3. Confirm installation.

4. Refresh GitHub.

## Requirements

- Access to the HorizonView GitHub repository.
- Access to the HorizonView Leantime instance.
- A supported userscript manager.

## Updates

The userscript has version metadata and an update URL.
Supported userscript managers can check for new versions.

## Support

Report bugs or request improvements through GitHub Issues.

Maintained by HorizonView.
