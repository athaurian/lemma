---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q023"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 70
question_label: "7.2 Exercise 70"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q023.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of the solid obtained by revolving the region under the graph of $y = \sin(x/2)$ from $x = 0$ to $x = 2\pi$ about the $y$-axis.

## Hint

Use cylindrical shells: $V = 2\pi\int_0^{2\pi} x\sin(x/2)\,dx$.

## Solution

Using shells of radius $x$ and height $\sin(x/2)$,

$$V = 2\pi\int_0^{2\pi} x\sin(x/2)\,dx.$$

Integrating by parts with $u = x$, $dv = \sin(x/2)dx$ gives $du = dx$ and $v = -2\cos(x/2)$, so

$$\int x\sin(x/2)\,dx = -2x\cos(x/2) + 4\sin(x/2).$$

Therefore

$$V = 2\pi\left[-2x\cos(x/2) + 4\sin(x/2)\right]_0^{2\pi} = 2\pi\left(-4\pi\cos\pi + 0 - 0\right) = 2\pi(4\pi) = 8\pi^2.$$

$$\boxed{V = 8\pi^2}$$

