---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q594"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 32
question_label: "7.7 Sample Test Problem 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q594.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \cos^5 x\sqrt{\sin x}\,dx$$

## Hint

Write $\cos^5 x = (1-\sin^2 x)^2\cos x$ and substitute $u = \sin x$.

## Solution

Since $\cos^5 x\,dx = (1-\sin^2 x)^2\cos x\,dx$, with $u = \sin x$,

$$\int\cos^5 x\sqrt{\sin x}\,dx = \int(1-u^2)^2u^{1/2}\,du = \int\left(u^{1/2}-2u^{5/2}+u^{9/2}\right)du.$$

Therefore

$$\boxed{\frac23\sin^{3/2}x-\frac47\sin^{7/2}x+\frac{2}{11}\sin^{11/2}x+C}$$
