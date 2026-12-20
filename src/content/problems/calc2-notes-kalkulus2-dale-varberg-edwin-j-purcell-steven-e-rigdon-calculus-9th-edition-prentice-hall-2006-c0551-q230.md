---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q230"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-preview11"
question_number: 12
question_label: "Preview Problem 12"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q230.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 563)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, find the length of the given curve.

12. $x = \tanh t$, $y = \operatorname{sech} t$, $0 \le t \le 4$

## Hint

Use $\operatorname{sech}' t = -\operatorname{sech} t\tanh t$ and $1 - \tanh^2 t = \operatorname{sech}^2 t$.

## Solution

$dx/dt = \operatorname{sech}^2 t$ and $dy/dt = -\operatorname{sech} t\tanh t$, so

$$\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 = \operatorname{sech}^4 t + \operatorname{sech}^2 t\tanh^2 t = \operatorname{sech}^2 t(\operatorname{sech}^2 t + \tanh^2 t) = \operatorname{sech}^2 t.$$

Thus

$$L = \int_0^4 \operatorname{sech} t\,dt = \left[2\arctan(e^t)\right]_0^4 = 2\arctan(e^4) - \frac{\pi}{2} \approx 1.115.$$