---
id: "calc1-notes-varberg-calculus-c0268-q08"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q08.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Find the value of the indicated sum.

$$\sum_{k=-1}^{6} k\sin\frac{k\pi}{2}$$

## Hint

Evaluate $\sin\frac{k\pi}{2}$ by the residue of $k$ modulo $4$ and discard the terms where it is zero.

## Solution

The values of $\sin\frac{k\pi}{2}$ repeat with period $4$. They are $-1, 0, 1, 0$ for $k \equiv -1, 0, 1, 2 \pmod 4$, so

$$\sum_{k=-1}^{6} k\sin\frac{k\pi}{2} = (-1)(-1) + 1\cdot 1 + 3(-1) + 5\cdot 1 = 1+1-3+5 = \boxed{4}.$$
