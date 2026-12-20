---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q281"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 29
question_label: "4.1 Exercise 29"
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

Use the identity $(i + 1)^3 - i^3 = 3i^2 + 3i + 1$ to prove Special Sum Formula 2.

## Hint

Sum the identity over $i = 1,\ldots,n$; the left side telescopes.

## Solution

Summing $(i+1)^3 - i^3 = 3i^2 + 3i + 1$ for $i = 1, \ldots, n$, the left side telescopes to $(n+1)^3 - 1$:
$$(n+1)^3 - 1 = 3\sum_{i=1}^n i^2 + 3\sum_{i=1}^n i + n.$$
Using Formula 1, $\sum i = \frac{n(n+1)}{2}$:
$$3\sum i^2 = (n+1)^3 - 1 - \frac{3n(n+1)}{2} - n = (n+1)\left[(n+1)^2 - \frac{3n}{2}\right] - (n+1) = (n+1)\left(n^2 + 2n + 1 - \frac{3n}{2} - 1\right) = (n+1)\left(n^2 + \frac n2\right) = \frac{n(n+1)(2n+1)}{2}.$$
Hence
$$\sum_{i=1}^n i^2 = \frac{n(n+1)(2n+1)}{6}.$$
