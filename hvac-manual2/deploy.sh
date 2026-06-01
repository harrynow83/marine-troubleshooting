#!/bin/bash

# MarineKit GitHub Pages Deployment Script

echo "🚀 Deploying MarineKit to GitHub Pages..."

# Build the app
echo "📦 Building the app..."
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "❌ Build failed. dist directory not found."
    exit 1
fi

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit"
fi

# Check if remote exists
if ! git remote | grep -q "origin"; then
    echo "⚠️  No git remote found."
    echo "Please add your GitHub repository as origin:"
    echo "  git remote add origin https://github.com/YOUR_USERNAME/marinekit.git"
    echo "Then run this script again."
    exit 1
fi

# Create or switch to gh-pages branch
echo "🌿 Creating gh-pages branch..."
git checkout -b gh-pages

# Copy dist contents to root
echo "📋 Copying build files..."
rm -rf *
cp -r dist/* .

# Commit and push
echo "📤 Committing and pushing to GitHub..."
git add .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages --force

# Switch back to main branch
echo "🔄 Switching back to main branch..."
git checkout main

echo "✅ Deployment complete!"
echo "🌐 Your app should be available at: https://YOUR_USERNAME.github.io/marinekit/"
