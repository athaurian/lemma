---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q143"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 39
question_label: "13.7 Exercise 39"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q143.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the center of mass of the homogeneous solid in Figure 9.

## Hint

Divide the first moments by $V=3$.

## Solution

With $V=3$ and the solid of Problem 38, $$\bar z = \frac{1}{3}\int_0^1\int_0^1\frac{(4-x-y)^2}{2}\,dy\,dx = \frac{1}{3}\cdot\frac{55}{12} = \frac{55}{36}.$$ By symmetry $\bar x=\bar y$, and $$\bar x = \frac{1}{3}\int_0^1\int_0^1 x(4-x-y)\,dy\,dx = \frac{1}{3}\int_0^1 x\left(\frac{7}{2}-x\right)dx = \frac{17}{36}.$$ The center of mass is $\boxed{\left(\frac{17}{36},\frac{17}{36},\frac{55}{36}\right)}$.
