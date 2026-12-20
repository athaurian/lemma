---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q347"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 29
question_label: "5.2 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q347.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume inside the "+" in Figure 16, assuming that both cylinders have radius $r$ and length $L$.

## Hint

Same decomposition as Problem 28, now symbolically: $2\pi r^2L$ minus the common region $8\cdot\frac{2r^3}{3}$.

## Solution

The two cylinders contribute $2\pi r^2L$. The common region has eight octants of volume $\int_0^r (r^2-z^2)\,dz = \frac{2r^3}{3}$, so it is $\frac{16r^3}{3}$. Therefore
$$V = \boxed{2\pi r^2L-\frac{16r^3}{3}}.$$
