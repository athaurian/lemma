---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q110"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 10
question_label: "7.3 Exercise 10"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q110.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \sin^{1/2} 2z \cos^{3} 2z \, dz$$

## Hint

The power of cosine is odd. Put $s = \sin 2z$.

## Solution

Write $\cos^{3}2z = (1-\sin^{2}2z)\cos 2z$ and put $s = \sin 2z$, $ds = 2\cos 2z\,dz$:

$$\int \sin^{1/2}2z\cos^{3}2z\,dz = \frac{1}{2}\int s^{1/2}(1-s^{2})\,ds = \frac{1}{2}\int (s^{1/2}-s^{5/2})\,ds = \frac{s^{3/2}}{3}-\frac{s^{7/2}}{7}+C.$$

$$\boxed{\int \sin^{1/2} 2z \cos^{3} 2z \, dz = \frac{\sin^{3/2}2z}{3}-\frac{\sin^{7/2}2z}{7}+C}$$
