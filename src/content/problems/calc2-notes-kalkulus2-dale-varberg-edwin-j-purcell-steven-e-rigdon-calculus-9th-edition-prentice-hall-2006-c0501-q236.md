---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q236"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps101"
question_number: 29
question_label: "10.1 Exercise 29"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q236.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Find the equation of the tangent line to the parabola $y^2 = -18x$ that is parallel to the line $3x - 2y + 4 = 0$.

## Hint

Parallel lines share a slope. Find where $y'$ equals the slope of the given line.

## Solution

The line $3x - 2y + 4 = 0$ has slope $\frac{3}{2}$. Differentiate $y^2 = -18x$: $2yy' = -18$, so $y' = -\frac{9}{y}$. Setting $-\frac{9}{y} = \frac{3}{2}$ gives $y = -6$. Then $36 = -18x$ gives $x = -2$.

At $(-2, -6)$ the tangent is $y + 6 = \frac{3}{2}(x + 2)$, that is, $y = \frac{3}{2}x - 3$ or $3x - 2y - 6 = 0$.
