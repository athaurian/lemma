---
id: "calc1-notes-varberg-calculus-c0268-q20"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q20.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Use Special Sum Formulas 1-4 to find the sum.

$$\sum_{i=1}^{10}\left[(i-1)(4i+3)\right]$$

## Hint

Expand the product into a quadratic in $i$ and sum term by term.

## Solution

$$(i-1)(4i+3) = 4i^2-i-3.$$

For $n = 10$, $\sum i^2 = 385$ and $\sum i = 55$, so

$$\sum_{i=1}^{10}(4i^2-i-3) = 4\cdot 385 - 55 - 30 = 1540-85 = \boxed{1455}.$$
