---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q220"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 220
question_label: "Sample Test Problem 11"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

Does $\lim_{(x,y)\to(0,0)}\frac{x-y}{x+y}$ exist? Explain.

## Hint

Try two different paths to the origin, for example $y=0$ and $x=0$.

## Solution

No. Along $y=0$ (with $x\ne 0$),
$$\frac{x-y}{x+y}=\frac{x}{x}=1,$$
so the limit along this path is $1$. Along $x=0$ (with $y\ne 0$),
$$\frac{x-y}{x+y}=\frac{-y}{y}=-1,$$
so the limit along this path is $-1$. Different paths give different limits, hence the two-variable limit does not exist.
