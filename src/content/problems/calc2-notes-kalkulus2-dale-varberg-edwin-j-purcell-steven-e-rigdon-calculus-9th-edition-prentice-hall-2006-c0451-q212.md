---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q212"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 47
question_label: "9.1 Exercise 47"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

47. Let $S = \{x: x$ is rational and $x^2 < 2\}$. Convince yourself that $S$ does not have a least upper bound in the rational numbers, but does have such a bound in the real numbers. In other words, the sequence of rational numbers $1, 1.4, 1.41, 1.414, \ldots$ has no limit within the rational numbers.

## Hint

If $q$ were a rational least upper bound, compare $q^2$ with $2$.

## Solution

Suppose $q \in \mathbb{Q}$ were a least upper bound of $S$.

- $q^2 = 2$ is impossible, since $\sqrt{2}$ is irrational.
- If $q^2 < 2$, pick a small positive rational $h$ with $h < 1$ and $h < \dfrac{2-q^2}{2q+2}$. Then $(q+h)^2 = q^2 + 2qh + h^2 < q^2 + (2q+2)h < 2$, so $q+h \in S$, contradicting that $q$ is an upper bound.
- If $q^2 > 2$, pick a small positive rational $h$ with $h < \dfrac{q^2-2}{2q}$. Then $(q-h)^2 = q^2 - 2qh + h^2 > q^2 - 2qh > 2$, so $q-h$ is also an upper bound of $S$, contradicting minimality.

Hence no rational least upper bound exists. In $\mathbb{R}$, the completeness property gives a least upper bound $\ell$, and the same argument forces $\ell^2 = 2$, that is, $\ell = \sqrt{2}$. This is the precise sense in which $1, 1.4, 1.41, 1.414, \ldots$ has no limit in $\mathbb{Q}$ but converges to $\sqrt{2}$ in $\mathbb{R}$.
