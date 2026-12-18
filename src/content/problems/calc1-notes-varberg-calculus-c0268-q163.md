---
id: "calc1-notes-varberg-calculus-c0268-q163"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 58
question_label: "58"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "true-false"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)"
---

## Problem

Decide whether the statement is true or false. Then justify your answer.

If $f(x) \ge 0$ and $\int_a^b f(x)\,dx = 0$, then $f(x) = 0$ for all $x$ in $[a,b]$.

## Hint

Assume $f(c) > 0$ at a point of continuity and use that $f$ stays positive nearby.

## Solution

True (for continuous $f$). Suppose $f(c) > 0$ for some $c$ in $[a,b]$. By continuity there is an interval around $c$ on which $f > \frac{f(c)}{2}$. Then $\int_a^b f \ge \frac{f(c)}{2}\cdot(\text{length of that interval}) > 0$, a contradiction. Hence $f(c) = 0$ for every $c$.
