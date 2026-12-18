---
id: "calc1-notes-varberg-calculus-c0268-q165"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 60
question_label: "60"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "true-false"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q165.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)"
---

## Problem

Decide whether the statement is true or false. Then justify your answer.

If $f$ and $g$ are continuous and $f(x) > g(x)$ for all $x$ in $[a,b]$, then

$$\left|\int_a^b f(x)\,dx\right| > \left|\int_a^b g(x)\,dx\right|.$$

## Hint

Pointwise inequality of functions does not control the absolute values of the integrals.

## Solution

False. Take $[a,b] = [0,1]$, $f(x) = 1$ and $g(x) = -2$. Then $f > g$ everywhere, but

$$\left|\int_0^1 1\,dx\right| = 1 < 2 = \left|\int_0^1 (-2)\,dx\right|.$$
