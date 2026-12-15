# Simple Inversion-Aware DNA Alignment Visualizer
It demonstrates how detecting one inverted DNA block before global alignment can improve a simple pairwise alignment result.

## What the application does

1. Reads a reference DNA string and a query DNA string.
2. Computes a baseline Needleman-Wunsch global alignment.
3. Tries candidate blocks in the query as reverse-complements.
4. Realigns each candidate to the reference.
5. Keeps a candidate only when it improves the alignment score.
6. Displays before/after score, identity, alignment, detected block, and corrected query.


## Project structure

```text
https://github.com/Engr-Golam-Rabbany/Simple-Inversion-Aware-DNA-Alignment-Visualizer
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

The inversion search is exhaustive, detects at most one inversion, and is not intended for real whole-genome analysis or clinical interpretation.

## Developed By 

Name: Engr. Golam Rabbany;
Student ID: 1025054802

Name: Sanaullah;
Student ID: 1025054801
