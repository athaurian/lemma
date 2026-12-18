---
id: "calc1-notes-varberg-calculus-c0268-q14"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Write the indicated sum in sigma notation.

$$f(w_1)\Delta x+f(w_2)\Delta x+\dots+f(w_n)\Delta x$$

## Hint

Every term is the same product, indexed by $i$.

## Solution

The $i$-th term is $f(w_i)\Delta x$, so

$$f(w_1)\Delta x+f(w_2)\Delta x+\dots+f(w_n)\Delta x = \boxed{\sum_{i=1}^{n} f(w_i)\Delta x}.$$

This is exactly the Riemann sum of $f$ for a partition with sample points $w_i$ and subinterval widths $\Delta x$.
