---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q610"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 48
question_label: "7.7 Sample Test Problem 48"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q610.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of the solid created by revolving the region bounded by the $x$-axis and the curve $y = 4x\sqrt{2-x}$ about the $y$-axis.

## Hint

Use cylindrical shells.

## Solution

Using shells,

$$V = 2\pi\int_0^2 x\cdot 4x\sqrt{2-x}\,dx = 8\pi\int_0^2 x^2\sqrt{2-x}\,dx.$$

With $u = 2-x$, $x = 2-u$ and

$$\int_0^2 x^2\sqrt{2-x}\,dx = \int_0^2(4-4u+u^2)u^{1/2}\,du = \frac{16\sqrt2}{3}-\frac{32\sqrt2}{5}+\frac{16\sqrt2}{7} = \frac{128\sqrt2}{105}.$$

Therefore

$$\boxed{V = \frac{1024\pi\sqrt2}{105}}$$
