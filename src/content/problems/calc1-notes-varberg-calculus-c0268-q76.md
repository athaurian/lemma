---
id: "calc1-notes-varberg-calculus-c0268-q76"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q76.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
---

## Problem

Use the given values of $a$ and $b$ and express the given limit as a definite integral.

$$\lim_{\|P\| \to 0}\sum_{i=1}^{n}\left(\sin\bar{x}_i\right)\Delta x_i,\quad a = 0,\ b = \pi$$

## Hint

The sampled function is $\sin x$.

## Solution

The sums are Riemann sums for $f(x) = \sin x$ on $[0,\pi]$, so

$$\lim_{\|P\| \to 0}\sum_{i=1}^{n}\left(\sin\bar{x}_i\right)\Delta x_i = \boxed{\int_{0}^{\pi}\sin x\,dx}.$$
