# Quick Start Guide

## Option 1: Use Immediately (with sample questions)

The app already works with 15 sample immunology questions!

1. Open `index.html` in your browser
2. Click "Start Today's Quiz"
3. Your progress will be saved automatically

## Option 2: Generate Questions from Your Epub (Recommended)

### Prerequisites
- Python 3.8+
- Anthropic API key ([get one here](https://console.anthropic.com/))
- Your immunology epub file

### Steps

**1. Install dependencies:**
```bash
pip install anthropic beautifulsoup4 lxml
```

**2. Set your API key:**

**Mac/Linux:**
```bash
export ANTHROPIC_API_KEY='sk-ant-...'
```

**Windows:**
```cmd
set ANTHROPIC_API_KEY=sk-ant-...
```

**3. Update the script:**

Edit `generate_questions.py`, line 191:
```python
EPUB_PATH = "your_book_name.epub"  # Change to your filename
```

**4. Run the generator:**
```bash
python generate_questions.py
```

Wait 5-10 minutes. You'll see:
```
📖 Processing epub file...
✓ Extracted 20 chapters
🤖 Generating questions using Claude API...
💾 Saving 180 questions to questions.json
✅ Done!
```

**5. Refresh `index.html` in your browser** - your new questions are loaded!

## Deploy to GitHub Pages

**1. Create repository on GitHub**

**2. Push your files:**
```bash
git init
git add index.html questions.json README.md .gitignore
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/immunology-quiz.git
git push -u origin main
```

**3. Enable Pages:**
- Go to repository Settings → Pages
- Source: main branch
- Save

**4. Visit your site:**
`https://YOUR-USERNAME.github.io/immunology-quiz/`

## Tips

✅ **Do:**
- Test locally first (open index.html in browser)
- Review generated questions for accuracy
- Bookmark the site on your phone
- Set a daily reminder to take the quiz

❌ **Don't:**
- Commit your epub file to GitHub (it's in .gitignore)
- Share your API key
- Skip reviewing the generated questions

## Troubleshooting

**Q: App shows "Loading questions..."**  
A: Make sure `questions.json` is in the same folder as `index.html`

**Q: "No questions available"**  
A: Check that `questions.json` is valid JSON (paste into jsonlint.com)

**Q: Python script errors**  
A: Install dependencies: `pip install anthropic beautifulsoup4 lxml`

**Q: API key error**  
A: Check the key is set: `echo $ANTHROPIC_API_KEY`

## Next Steps

- Review questions in `questions.json` and edit any you want to improve
- Adjust number of daily questions (search for `slice(0, 10)` in index.html)
- Share your progress with study buddies!

---

**Need help?** Check the full README.md for detailed documentation.
