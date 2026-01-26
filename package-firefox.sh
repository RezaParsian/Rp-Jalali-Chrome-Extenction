#!/bin/bash
# Script to package the Firefox extension

# Create a temporary directory for packaging
mkdir -p firefox-package

# Copy all necessary files to the package directory
cp manifest.json main.js jalaali.min.js icon-16.png icon-48.png icon-96.png icon-128.png README.md PRIVACY_POLICY.md firefox-package/

# Create the ZIP package
cd firefox-package
zip -r ../rp-jalali-firefox-extension.zip *.json *.js *.png *.md

# Return to original directory
cd ..

# Clean up temporary directory
rm -rf firefox-package

echo "Firefox extension package created: rp-jalali-firefox-extension.zip"
echo "You can now submit this file to addons.mozilla.org"