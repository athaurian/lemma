---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q307"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 307
question_label: "13.2 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q307.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

4. $\displaystyle\int_{-1}^1\int_1^2 (x+y^2)\,dy\,dx$

## Hint

Integrate with respect to $y$ first, then use that $\int_{-1}^1 x\,dx=0$ by symmetry.

## Solution

The inner integral is
$$\int_1^2 (x+y^2)\,dy = \left[xy+\frac{y^3}{3}\right]_1^2 = x+\frac{7}{3}.$$
Hence
$$\int_{-1}^1 \left(x+\frac{7}{3}\right)dx = \left[\frac{x^2}{2}+\frac{7x}{3}\right]_{-1}^1 = \frac{14}{3},$$
since the $x^2/2$ terms cancel and $\int_{-1}^1 x\,dx=0$.
