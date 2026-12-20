---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q456"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 28
question_label: "12.4 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q456.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the most general function $f(\mathbf{p})$ satisfying $\nabla f(\mathbf{p}) = \mathbf{p}$.

## Hint

Try $f = \frac{1}{2}|\mathbf{p}|^2 = \frac{1}{2}(x^2+y^2+z^2)$ and add a constant.

## Solution

If $\mathbf{p} = (x,y,z)$, the conditions are $f_x = x$, $f_y = y$, $f_z = z$. Integrating,

$$f(x,y,z) = \frac{x^2}{2}+A(y,z) = \frac{x^2}{2}+\frac{y^2}{2}+B(z) = \frac{x^2+y^2+z^2}{2}+C.$$

So the most general function is

$$f(\mathbf{p}) = \frac{1}{2}|\mathbf{p}|^2 + C.$$
