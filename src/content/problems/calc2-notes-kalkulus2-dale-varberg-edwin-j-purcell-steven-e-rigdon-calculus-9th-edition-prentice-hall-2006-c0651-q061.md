---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q061"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 61
question_label: "12.6 Exercise 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q061.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

25. If $3x^{2}z+y^{3}-xyz^{3}=0$, find $\partial z/\partial x$ (Example 7).

## Hint

With $F=3x^{2}z+y^{3}-xyz^{3}$, we have $\partial z/\partial x=-F_{x}/F_{z}$.

## Solution

With $F=3x^{2}z+y^{3}-xyz^{3}$,
$$F_{x}=6xz-yz^{3},\qquad F_{z}=3x^{2}-3xyz^{2}.$$
Hence
$$\frac{\partial z}{\partial x}=-\frac{6xz-yz^{3}}{3x^{2}-3xyz^{2}}=\frac{yz^{3}-6xz}{3x^{2}-3xyz^{2}}=\frac{z(yz^{2}-6x)}{3(x^{2}-xyz^{2})}.$$