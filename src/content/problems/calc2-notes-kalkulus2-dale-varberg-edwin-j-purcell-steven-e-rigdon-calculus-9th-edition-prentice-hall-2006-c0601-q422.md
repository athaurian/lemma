---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q422"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps123"
question_number: 33
question_label: "12.3 Exercise 33"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q422.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 643 / book p. 634)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let

$$f(x,y) = \begin{cases} \frac{x^2-4y^2}{x-2y}, & \text{if } x \ne 2y \\ g(x), & \text{if } x = 2y \end{cases}$$

If $f$ is continuous in the whole plane, find a formula for $g(x)$.

## Hint

Factor $x^2-4y^2 = (x-2y)(x+2y)$ and take the limit along $x\to 2y$.

## Solution

For $x \ne 2y$,

$$\frac{x^2-4y^2}{x-2y} = x+2y.$$

At a point with $x = 2y$, continuity forces $g(x) = x+2y = x + x = 2x$. Hence

$$g(x) = 2x.$$
