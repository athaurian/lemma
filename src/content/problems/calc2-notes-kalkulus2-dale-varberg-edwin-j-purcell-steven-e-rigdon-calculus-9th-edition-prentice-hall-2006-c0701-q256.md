---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q256"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Review Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "Chapter 14 Review Preview Problem 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q256.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 739)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, find the gradient of the given function.

$$f(x,y) = xe^{-xy} + ye^{xy}$$

## Hint

Use the product rule and the chain rule in each variable.

## Solution

Differentiating in $x$:

$$f_x = e^{-xy} + x\left(-ye^{-xy}\right) + y\left(ye^{xy}\right) = e^{-xy} - xy e^{-xy} + y^2 e^{xy}.$$

Differentiating in $y$:

$$f_y = x\left(-xe^{-xy}\right) + e^{xy} + y\left(xe^{xy}\right) = -x^2 e^{-xy} + e^{xy} + xy e^{xy}.$$

So

$$\nabla f = \boxed{\left(e^{-xy}(1 - xy) + y^2 e^{xy},\ e^{xy}(1 + xy) - x^2 e^{-xy}\right)}.$$
