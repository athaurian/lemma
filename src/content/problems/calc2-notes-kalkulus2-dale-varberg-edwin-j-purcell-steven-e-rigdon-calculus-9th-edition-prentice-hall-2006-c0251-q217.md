---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q217"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 20
question_label: "4.7 Concepts Test 20"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$D_x\left[\int_0^{x^2} \frac{1}{1+t^2}\,dt\right] = \frac{1}{1+x^4}.$$

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Apply the chain rule to the upper limit.

## Solution

**False.** With $u = x^2$ and $du/dx = 2x$,
$$D_x\left[\int_0^{x^2} \frac{dt}{1+t^2}\right] = \frac{1}{1+(x^2)^2}\cdot 2x = \frac{2x}{1+x^4}.$$
The printed right-hand side is missing the factor $2x$.
