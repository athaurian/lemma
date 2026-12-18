---
id: "calc1-notes-varberg-calculus-c0268-q22"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q22.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Use Special Sum Formulas 1-4 to find the sum.

$$\sum_{k=1}^{10} 5k(k+4)^2$$

## Hint

Expand $(k+4)^2$ and reduce the summand to a combination of $k^3$, $k^2$ and $k$.

## Solution

$$5k(k+4)^2 = 5k\left(k^2+8k+16\right) = 5\left(k^3+8k^2+16k\right).$$

For $n = 10$, $\sum k^3 = 3025$, $\sum k^2 = 385$ and $\sum k = 55$, so

$$5\left(3025+8\cdot 385+16\cdot 55\right) = 5\left(3025+3080+880\right) = 5\cdot 6985 = \boxed{34925}.$$
