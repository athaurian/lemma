---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q018"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 65
question_label: "7.2 Exercise 65"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q018.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the region bounded by the curve $y = \ln x$, the $x$-axis, and the line $x = e$.

## Hint

The curve meets the $x$-axis at $x = 1$, so integrate $\ln x$ from $1$ to $e$.

## Solution

Since $\ln x = 0$ at $x = 1$ and $\ln x \ge 0$ on $[1, e]$, the area is

$$A = \int_1^e \ln x \, dx.$$

Integrating by parts ($u = \ln x$, $dv = dx$) gives $\int \ln x \, dx = x\ln x - x$, so

$$A = \left[x\ln x - x\right]_1^e = (e\cdot 1 - e) - (1\cdot 0 - 1) = 0 + 1 = 1.$$

$$\boxed{A = 1}$$

