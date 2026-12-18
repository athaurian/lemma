---
id: "calc1-notes-varberg-calculus-c0268-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q02.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Find the value of the indicated sum.

$$\sum_{i=1}^{6} i^2$$

## Hint

Add the six squares, or use the formula for the sum of the first $n$ squares.

## Solution

$$\sum_{i=1}^{6} i^2 = 1+4+9+16+25+36 = \boxed{91}.$$

With Special Sum Formula 2, $\sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$, so for $n=6$ it equals $\frac{6\cdot 7\cdot 13}{6} = 91$.
