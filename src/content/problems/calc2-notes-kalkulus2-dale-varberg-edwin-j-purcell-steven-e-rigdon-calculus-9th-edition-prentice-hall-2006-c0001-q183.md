---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q183"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q183.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 31)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The equation printed for Problem 22 is not a circle (the coefficients of x^2 and y^2 are 1 and 4); the solution completes the square to an ellipse and says so."
---

## Problem

*In Problems 17–22, find the center and radius of the circle with the given equation.*

22. $x^2+16x+\frac{105}{16}+4y^2+3y=0$

## Hint

Complete the square in both variables and look closely at the coefficients of $x^2$ and $y^2$.

## Solution

Complete the square:

$$(x^2+16x+64)+4\left(y^2+\tfrac{3}{4}y+\tfrac{9}{64}\right)=64-\frac{105}{16}+\frac{9}{16}$$

$$(x+8)^2+4\left(y+\tfrac{3}{8}\right)^2=58$$

Because the coefficients of the squared terms differ ($1$ versus $4$), the equation as printed is **not** a circle: it is an ellipse centered at $\left(-8,-\tfrac{3}{8}\right)$ with semi-axes $\sqrt{58}\approx 7.62$ (horizontal) and $\frac{\sqrt{58}}{2}\approx 3.81$ (vertical). No radius exists.
