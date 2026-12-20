---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q283"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 31
question_label: "4.1 Exercise 31"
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

Use the identity $(i + 1)^5 - i^5 = 5i^4 + 10i^3 + 10i^2 + 5i + 1$ to prove Special Sum Formula 4.

## Hint

Sum over $i = 1,\ldots,n$ and use Formulas 1-3.

## Solution

Summing for $i = 1, \ldots, n$, the left side telescopes to $(n+1)^5 - 1$:
$$(n+1)^5 - 1 = 5\sum i^4 + 10\sum i^3 + 10\sum i^2 + 5\sum i + n.$$
Using Formulas 1-3,
$$5\sum i^4 = (n+1)^5 - 1 - \frac{10n^2(n+1)^2}{4} - \frac{10n(n+1)(2n+1)}{6} - \frac{5n(n+1)}{2} - n.$$
Simplifying,
$$\sum_{i=1}^n i^4 = \frac{n(n+1)(2n+1)(3n^2+3n-1)}{30}.$$
