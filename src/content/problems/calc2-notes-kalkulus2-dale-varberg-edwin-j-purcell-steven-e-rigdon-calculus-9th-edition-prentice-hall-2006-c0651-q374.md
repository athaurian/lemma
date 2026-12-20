---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q374"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 374
question_label: "13.3 Exercise 29"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q374.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

29. Solid in the first octant bounded by the cylinder $z=\tan x^{2}$ and the planes $x=y$, $x=1$, and $y=0$

## Hint

Here $0\le x\le 1$, $0\le y\le x$, $0\le z\le\tan(x^{2})$.

## Solution

$$V=\int_{0}^{1}\int_{0}^{x}\tan(x^{2})\,dy\,dx=\int_{0}^{1}x\tan(x^{2})\,dx=\left[-\frac{1}{2}\ln\cos(x^{2})\right]_{0}^{1}=-\frac{1}{2}\ln(\cos 1)\approx 0.307.$$
