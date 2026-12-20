---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q495"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 42
question_label: "11.5 Exercise 42"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q495.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 597)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integrals in Problems 41 and 42.

42. $\int_{-1}^1\left[(1 + t)^{3/2}\mathbf{i} + (1 - t)^{3/2}\mathbf{j}\right]dt$

## Hint

Integrate componentwise.

## Solution

$$\int_{-1}^1(1+t)^{3/2}dt = \left[\frac25(1+t)^{5/2}\right]_{-1}^1 = \frac25\cdot 2^{5/2} = \frac{8\sqrt2}{5},$$

and the same value for the $j$ component by symmetry. Hence

$$\frac{8\sqrt2}{5}(\mathbf{i} + \mathbf{j}).$$