---
id: "calc1-notes-varberg-calculus-c0268-q135"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q135.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)"
---

## Problem

Find the interval(s) on which the graph of $y = f(x)$, $x \ge 0$, is (a) increasing, and (b) concave up.

$$f(x) = \int_0^x (t+\sin t)\,dt$$

## Hint

$f'(x) = x+\sin x$ and $f''(x) = 1+\cos x$.

## Solution

Since $|\sin x| \le x$ for $x \ge 0$, $f'(x) = x+\sin x \ge 0$, so $f$ is increasing on $\boxed{[0,\infty)}$.

$f''(x) = 1+\cos x \ge 0$, with equality only at $x = \pi, 3\pi, 5\pi, \dots$ Therefore $f$ is concave up on each interval $(0,\pi)$, $(\pi,3\pi)$, $(3\pi,5\pi)$, and so on.
