---
id: "calc1-notes-varberg-calculus-c0268-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q04.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Find the value of the indicated sum.

$$\sum_{l=3}^{8}(l+1)^2$$

## Hint

Shift the index with $j = l+1$, so the sum runs over consecutive squares.

## Solution

Let $j = l+1$. As $l$ runs from $3$ to $8$, $j$ runs from $4$ to $9$, so

$$\sum_{l=3}^{8}(l+1)^2 = \sum_{j=4}^{9} j^2 = 16+25+36+49+64+81 = \boxed{271}.$$
