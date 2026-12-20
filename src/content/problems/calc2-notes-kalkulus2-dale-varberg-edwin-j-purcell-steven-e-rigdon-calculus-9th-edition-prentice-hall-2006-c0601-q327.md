---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q327"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps121"
question_number: 30
question_label: "12.1 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q327.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 632 / book p. 623)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-32, describe geometrically the domain of each of the indicated functions of three variables.

$$f(x,y,z) = \frac{(144-16x^2-16y^2+9z^2)^{3/2}}{xyz}$$

## Hint

Both the radicand and the denominator constrain the domain.

## Solution

Two conditions apply:

- $144-16x^2-16y^2+9z^2 \ge 0$, that is $16x^2+16y^2-9z^2 \le 144$: on or inside the hyperboloid of one sheet $16x^2+16y^2-9z^2 = 144$.
- $xyz \ne 0$: exclude the three coordinate planes.

The domain is therefore the interior region of that hyperboloid with the three coordinate planes removed.
