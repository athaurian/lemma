---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q282"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 30
question_label: "4.1 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 231)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the identity $(i + 1)^4 - i^4 = 4i^3 + 6i^2 + 4i + 1$ to prove Special Sum Formula 3.

## Hint

Sum over $i = 1,\ldots,n$ and use Formulas 1 and 2.

## Solution

Summing for $i = 1, \ldots, n$, the left side telescopes to $(n+1)^4 - 1$:
$$(n+1)^4 - 1 = 4\sum i^3 + 6\sum i^2 + 4\sum i + n.$$
Using Formulas 1 and 2,
$$4\sum i^3 = (n+1)^4 - 1 - n(n+1)(2n+1) - 2n(n+1) - n = (n+1)^4 - n(n+1)(2n+1) - 2n(n+1) - (n+1) = (n+1)\left[(n+1)^3 - n(2n+1) - 2n - 1\right] = (n+1)\left[n^3 + 3n^2 + 3n - 2n^2 - 3n\right] = (n+1)(n^3 + n^2) = n^2(n+1)^2.$$
Hence
$$\sum_{i=1}^n i^3 = \frac{n^2(n+1)^2}{4} = \left[\frac{n(n+1)}{2}\right]^2.$$
