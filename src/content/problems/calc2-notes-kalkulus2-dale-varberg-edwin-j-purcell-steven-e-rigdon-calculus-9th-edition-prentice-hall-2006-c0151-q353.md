---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q353
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 57
question_label: '57'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q353.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

Sketch the graph of $P(n)$ of Problem 56, and from it estimate the value of $n$ that maximizes $P$. Find this $n$ exactly by the methods of calculus.

## Hint

$P(n)$ is a downward-opening parabola, so its vertex gives the maximum.

## Solution

From Problem 56,

$$P(n) = -\frac{n^{2}}{2} + 200n - 7000.$$

This is a downward-opening parabola with $P(100) = 8000$, vertex near $n = 200$, and $P(400) = -7000$, so the sketch suggests the maximum at about $n = 200$ with profit about 13,000 dollars.

By calculus,

$$P'(n) = -n + 200 = 0 \implies n = 200,$$

and $P''(n) = -1 < 0$, so this is the maximum. Therefore

$$\boxed{n = 200}, \qquad P(200) = -20000 + 40000 - 7000 = \boxed{13{,}000}\ \text{dollars}.$$
