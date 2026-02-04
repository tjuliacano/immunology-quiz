# Immunology Daily Quiz App

A progressive web app for daily immunology practice with spaced repetition, progress tracking, and detailed analytics.

## Features

✨ **Daily Quiz Mode**: 10 questions per session  
📊 **Progress Tracking**: Accuracy, streaks, and topic performance  
🎯 **Smart Question Selection**: Avoids recently answered questions  
💾 **Persistent Storage**: All progress saved locally in browser  
📱 **Responsive Design**: Works on desktop and mobile  
🎨 **Beautiful UI**: Modern design with smooth animations

## Setup Guide

### Step 1: Generate Questions from Your Epub

1. **Install Python dependencies:**
```bash
pip install -r requirements.txt
```

2. **Set your Anthropic API key:**
```bash
export ANTHROPIC_API_KEY='your-api-key-here'
```

3. **Place your epub file** in this directory and name it `cellular_molecular_immunology.epub`  
   (Or update the `EPUB_PATH` variable in `generate_questions.py`)

4. **Run the question generator:**
```bash
python generate_questions.py
```

This will:
- Extract text from your epub chapter by chapter
- Generate high-quality multiple-choice questions using Claude
- Save all questions to `questions.json`
- Take about 5-10 minutes depending on book size

**💡 Cost estimate:** Generating ~200-300 questions typically costs $2-5 in API usage.

### Step 2: Deploy to GitHub Pages

1. **Create a new GitHub repository:**
   - Go to github.com and create a new repository
   - Name it something like `immunology-quiz`
   - Keep it public (required for GitHub Pages)

2. **Upload your files:**
```bash
git init
git add index.html questions.json README.md
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/immunology-quiz.git
git push -u origin main
```

3. **Enable GitHub Pages:**
   - Go to your repository settings
   - Navigate to "Pages" in the sidebar
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be live at: `https://YOUR-USERNAME.github.io/immunology-quiz/`

### Step 3: Use the App

1. **Open your deployed site** (the GitHub Pages URL)
2. **Bookmark it** on your phone/desktop for easy access
3. **Start your daily quiz!**

## File Structure

```
immunology-quiz/
├── index.html              # Main app (React in single HTML file)
├── questions.json          # Your generated questions
├── generate_questions.py   # Question generator script
├── requirements.txt        # Python dependencies
└── README.md              # This file
```

## Customization

### Adjust Question Generation

Edit `generate_questions.py`:
- `questions_per_chunk`: Number of questions per content chunk (default: 3)
- `max_chunks_per_chapter`: Limit chunks to control total questions (default: 2)

### Modify Daily Quiz Size

Edit `index.html`, find `generateDailyQuestions()` function:
```javascript
return shuffled.slice(0, 10);  // Change 10 to your desired number
```

### Change Color Scheme

Edit the CSS in `index.html`. Main colors:
- Primary: `#3b82f6` (blue)
- Secondary: `#8b5cf6` (purple)
- Background: `#0a1628` (dark blue)

## How It Works

### Question Generation Process

1. **Extract**: Parse epub file and extract text by chapter
2. **Chunk**: Split chapters into digestible pieces (~4000 chars)
3. **Generate**: Use Claude API to create questions with:
   - Clear, specific questions testing understanding
   - Four plausible answer options
   - Correct answer index
   - Educational explanations
   - Difficulty level and topic tags
4. **Save**: Store in structured JSON format

### App Logic

1. **Question Selection**: 
   - Prioritizes unanswered questions
   - Shuffles to ensure variety
   - Resets pool when all questions answered

2. **Progress Tracking**:
   - Saves to browser localStorage
   - Tracks: total answered, accuracy, streak, per-topic performance
   - Persists across sessions

3. **Spaced Repetition**: 
   - Currently tracks answered questions to avoid immediate repeats
   - Can be enhanced with more sophisticated algorithms

## Troubleshooting

**Questions not loading?**
- Check browser console for errors
- Ensure `questions.json` is in the same directory as `index.html`
- Verify JSON is valid (use jsonlint.com)

**API errors during generation?**
- Check API key is set correctly
- Verify you have API credits
- Try reducing `questions_per_chunk` to lower API usage

**GitHub Pages not working?**
- Wait 5-10 minutes after enabling (deployment takes time)
- Ensure repository is public
- Check Settings → Pages shows "Your site is live"

## Future Enhancements

Possible additions:
- Advanced spaced repetition (SM-2 algorithm)
- Question flagging/bookmarking
- Export/import progress
- Dark/light mode toggle
- Offline PWA support
- Daily streak notifications

## License

This project is for personal educational use.

## Credits

Built with:
- React 18
- Claude API (Anthropic)
- BeautifulSoup4 (Python)
- Lucide Icons

---

**Happy studying! 🧬**
