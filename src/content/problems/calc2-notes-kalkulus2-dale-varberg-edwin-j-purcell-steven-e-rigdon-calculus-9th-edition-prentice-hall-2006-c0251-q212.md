---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q212"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 15
question_label: "4.7 Concepts Test 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The value of $\int_x^{x+2\pi} (\sin t + \cos t)\,dt$ is independent of $x$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Evaluate the integral, or use the periodicity of the integrand.

## Solution

**True.** Both $\sin t$ and $\cos t$ have period $2\pi$, and
$$\int_x^{x+2\pi}(\sin t + \cos t)\,dt = \big[-\cos t + \sin t\big]_x^{x+2\pi} = 0$$
for every $x$. The value is always $0$.
