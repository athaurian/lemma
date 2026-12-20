---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q365"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps122"
question_number: 22
question_label: "12.2 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q365.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 637 / book p. 628)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $F(x,y) = \ln(x^2+xy+y^2)$, find $F_x(-1,4)$ and $F_y(-1,4)$.

## Hint

$\frac{\partial}{\partial x}\ln u = \frac{u_x}{u}$.

## Solution

$$F_x = \frac{2x+y}{x^2+xy+y^2}, \qquad F_y = \frac{x+2y}{x^2+xy+y^2}.$$

At $(-1,4)$ the denominator is $1-4+16 = 13$, so

$$F_x(-1,4) = \frac{2}{13}, \qquad F_y(-1,4) = \frac{7}{13}.$$
