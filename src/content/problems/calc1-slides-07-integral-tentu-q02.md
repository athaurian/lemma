---
id: "calc1-slides-07-integral-tentu-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 07 Integral Tentu"
paper_slug: "calc1-slides-07-integral-tentu"
question_number: 2
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "calc_01/slides/07_integral_tentu.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Perlihatkan bahwa $\sum_{i=1}^{n} (a_{i+1} - a_i) = a_{n+1} - a_1$.

## Hint

Write the sum term by term. Each $a_i$ for $2 \le i \le n$ appears once with a plus sign and once with a minus sign.

## Solution

For $n \ge 1$,

$$\sum_{i=1}^{n} (a_{i+1} - a_i) = (a_2 - a_1) + (a_3 - a_2) + (a_4 - a_3) + \cdots + (a_{n+1} - a_n).$$

The sum telescopes: $-a_1$ has no partner, every intermediate term $a_i$ ($2 \le i \le n$) cancels with $+a_i$ from the preceding term, and $a_{n+1}$ has no partner. Only the two end terms remain,

$$\sum_{i=1}^{n} (a_{i+1} - a_i) = a_{n+1} - a_1.$$
