---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q260"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Review Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 16
question_label: "Chapter 14 Review Preview Problem 16"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q260.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 739)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, find the gradient of the given function.

$$f(x,y,z) = \frac{1}{\sqrt{x^2 + y^2 + z^2}}$$

## Hint

Write $f = (x^2+y^2+z^2)^{-1/2}$ and use the chain rule.

## Solution

With $f = (x^2+y^2+z^2)^{-1/2}$,

$$f_x = -\frac{1}{2}(x^2+y^2+z^2)^{-3/2}\cdot 2x = -\frac{x}{(x^2+y^2+z^2)^{3/2}},$$

and similarly for $y$ and $z$. Hence

$$\nabla f = \boxed{-\frac{(x,\ y,\ z)}{(x^2+y^2+z^2)^{3/2}}}.$$
