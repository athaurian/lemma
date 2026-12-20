---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q109"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 16
question_label: "3.9 Exercise 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q109.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the $xy$-equation of the curve through $(1, 2)$ whose slope at any point is three times the square of its $y$-coordinate.

## Hint

The slope is $dy/dx = 3y^2$; separate variables and use the point.

## Solution

The slope condition gives
$$\frac{dy}{dx} = 3y^2 \quad\Longrightarrow\quad \frac{dy}{y^2} = 3\,dx \quad\Longrightarrow\quad -\frac1y = 3x + C.$$
The curve passes through $(1,2)$: $-\frac12 = 3 + C$, so $C = -\frac72$. Thus
$$-\frac1y = 3x - \frac72 = \frac{6x - 7}{2} \quad\Longrightarrow\quad \boxed{y = \frac{2}{7 - 6x}}.$$
