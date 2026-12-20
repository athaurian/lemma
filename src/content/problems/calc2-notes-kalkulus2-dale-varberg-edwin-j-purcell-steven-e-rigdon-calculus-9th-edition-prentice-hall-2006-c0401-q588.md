---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q588"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 26
question_label: "7.7 Sample Test Problem 26"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q588.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \cos^4\frac{x}{2}\,dx$$

## Hint

Substitute $u = x/2$ and use the reduction formula for $\cos^4u$.

## Solution

Let $u = x/2$, $dx = 2du$:

$$\int\cos^4\frac{x}{2}\,dx = 2\int\cos^4 u\,du = 2\left(\frac{3u}{8}+\frac{\sin 2u}{4}+\frac{\sin 4u}{32}\right)+C.$$

With $u = x/2$,

$$\boxed{\frac{3x}{8}+\frac{\sin x}{2}+\frac{\sin 2x}{16}+C}$$
