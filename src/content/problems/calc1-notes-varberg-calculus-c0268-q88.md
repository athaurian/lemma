---
id: "calc1-notes-varberg-calculus-c0268-q88"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q88.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
---

## Problem

Calculate $\int_a^b f(x)\,dx$, where $a$ and $b$ are the left and right end points for which $f$ is defined, by using the Interval Additive Property and the appropriate area formulas from plane geometry. Begin by graphing the given function.

$$f(x) = 4-|x|,\quad -4 \le x \le 4$$

## Hint

The graph is a triangle with vertices $(-4,0)$, $(0,4)$ and $(4,0)$.

## Solution

The graph of $f(x) = 4-|x|$ is a triangle above the axis with base $8$ and height $4$. Therefore

$$\int_{-4}^{4}\left(4-|x|\right)dx = \frac12\cdot 8\cdot 4 = \boxed{16}.$$
