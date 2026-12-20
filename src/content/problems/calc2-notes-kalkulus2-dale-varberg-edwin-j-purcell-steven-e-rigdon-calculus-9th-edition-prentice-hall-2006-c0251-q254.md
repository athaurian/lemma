---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q254"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 11
question_label: "Sample Test 11"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q254.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-12, evaluate the indicated integrals.

$$\int (x + 1)\sin(x^2 + 2x + 3)\,dx$$

## Hint

Substitute $u = x^2 + 2x + 3$.

## Solution

Let $u = x^2 + 2x + 3$, so $du = 2(x + 1)\,dx$. Then
$$\int (x + 1)\sin(x^2 + 2x + 3)\,dx = \frac12\int \sin u\,du = -\frac12\cos u + C = \boxed{-\frac12\cos(x^2 + 2x + 3) + C}.$$
