---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q282
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q282.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

The first derivative $f'$ is given. Find all values of $x$ that make the function $f$ (a) a local minimum and (b) a local maximum.

$$f'(x) = x^3(1 - x)^2$$

## Hint

A factor with an odd exponent changes sign at its zero; a factor with an even exponent does not.

## Solution

The zeros are $x = 0$ (from $x^3$, odd multiplicity) and $x = 1$ (from $(1 - x)^2$, even multiplicity).

- Near $x = 0$: $f' < 0$ for $x < 0$ and $f' > 0$ for $x > 0$ (the factor $(1-x)^2$ is positive near $0$). The derivative changes from negative to positive: local **minimum** at $x = 0$.
- Near $x = 1$: $(1 - x)^2 \ge 0$ and $x^3 > 0$, so $f' \ge 0$ on both sides: no sign change, hence neither a maximum nor a minimum at $x = 1$.

(a) Local minimum: $x = 0$. (b) Local maximum: none.
