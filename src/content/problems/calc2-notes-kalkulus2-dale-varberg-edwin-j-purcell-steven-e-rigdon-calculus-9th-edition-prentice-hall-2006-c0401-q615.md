---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q615"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 53
question_label: "7.7 Sample Test Problem 53"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q615.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

[E] Find the length of the segment of the curve $y = \ln(\sin x)$ from $x = \pi/6$ to $x = \pi/3$.

## Hint

Use $L = \int\sqrt{1+(y')^2}\,dx$ with $y' = \cot x$.

## Solution

With $y' = \cot x$,

$$L = \int_{\pi/6}^{\pi/3}\sqrt{1+\cot^2 x}\,dx = \int_{\pi/6}^{\pi/3}\csc x\,dx = \Big[\ln|\csc x-\cot x|\Big]_{\pi/6}^{\pi/3}.$$

At $\pi/3$, $\csc x-\cot x = (2-1)/\sqrt3 = 1/\sqrt3$, and at $\pi/6$ it is $2-\sqrt3$. Therefore

$$\boxed{L = \ln\frac{2+\sqrt3}{\sqrt3}}$$
