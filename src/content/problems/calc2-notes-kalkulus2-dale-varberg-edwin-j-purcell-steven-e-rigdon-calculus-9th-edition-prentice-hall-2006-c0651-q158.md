---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q158"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 158
question_label: "12.9 Exercise 4"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q158.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

4. Find the minimum of $f(x,y)=x^{2}+4xy+y^{2}$ subject to the constraint $x-y-6=0$.

## Hint

Here the constraint solves easily for $y=x-6$. Substitute and complete the square.

## Solution

With $y=x-6$:
$$f=x^{2}+4x(x-6)+(x-6)^{2}=6x^{2}-36x+36=6(x-3)^{2}-18.$$
The minimum is $-18$, at $x=3$ and $y=-3$.

(With a Lagrange multiplier: $2x+4y=\lambda$ and $4x+2y=-\lambda$ give $6x+6y=0$, so $y=-x$ and $x=3$ from $x-y=6$.)
