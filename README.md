# Simple Inversion-Aware DNA Alignment Visualizer

**Project code:** SIAA-01

A small CSE-oriented educational bioinformatics application. It demonstrates how detecting one inverted DNA block before global alignment can improve a simple pairwise alignment result.

## Live GitHub Pages version

This repository now includes a fully static browser version:

- `index.html` - web interface
- `style.css` - layout and design
- `app.js` - JavaScript implementation of Needleman-Wunsch and one-inversion search

Because the browser version is pure HTML/CSS/JavaScript, it can run directly on **GitHub Pages** without a Python server.

## What the application does

1. Reads a reference DNA string and a query DNA string.
2. Computes a baseline Needleman-Wunsch global alignment.
3. Tries candidate blocks in the query as reverse-complements.
4. Realigns each candidate to the reference.
5. Keeps a candidate only when it improves the alignment score.
6. Displays before/after score, identity, alignment, detected block, and corrected query.

## Demo input

Reference:

```text
ACGTTGCAAGTCCGTA
```

Query:

```text
ACGTCTTGCATCCGTA
```

Expected demonstration result:

- Before: score 20, identity about 77.8%
- Detected block: positions 4 to 10
- After: score 32, identity 100%

These are synthetic proof-of-concept results, not biological validation.

## Run locally in a browser

The simplest method is to double-click `index.html`.

For a local web server, from the project folder run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Deploy to GitHub Pages

### 1. Create a new GitHub repository

Example repository name:

```text
simple-risa-project
```

### 2. Open Command Prompt or PowerShell in this project folder

Example Windows path:

```text
C:\Users\Administrator\Downloads\simple_risa_project
```

### 3. Initialize Git and push

Replace `YOUR-USERNAME` with your actual GitHub username.

```bash
git init
git add .
git commit -m "Initial release of Simple Inversion-Aware DNA Alignment"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/simple-risa-project.git
git push -u origin main
```

If Git asks for identity first, run:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Then repeat the commit and push commands.

### 4. Enable GitHub Pages

On GitHub:

1. Open the repository.
2. Go to **Settings**.
3. Open **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main**.
6. Select folder **/(root)**.
7. Click **Save**.

The live application will normally be available at:

```text
https://YOUR-USERNAME.github.io/simple-risa-project/
```

## Python implementation

The original Python implementation remains available:

```bash
python src/app.py
```

## Optional Streamlit application

Install dependencies:

```bash
pip install -r requirements.txt
```

Run:

```bash
streamlit run streamlit_app.py
```

## Project structure

```text
simple_risa_project/
|-- index.html
|-- style.css
|-- app.js
|-- README.md
|-- requirements.txt
|-- streamlit_app.py
|-- src/
|   `-- app.py
|-- results/
|   `-- demo.txt
`-- docs/
    |-- Simple_Inversion_Aware_Alignment_Proposal.docx
    `-- Simple_Inversion_Aware_Alignment_Presentation.pptx
```

## Scope and limitation

This is an educational proof-of-concept for a CSE project. The inversion search is exhaustive, detects at most one inversion, and is not intended for real whole-genome analysis or clinical interpretation.
