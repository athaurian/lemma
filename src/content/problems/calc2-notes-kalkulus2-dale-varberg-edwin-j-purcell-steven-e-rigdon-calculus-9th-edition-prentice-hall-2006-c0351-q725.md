---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q725
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Concepts Test'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-concepts
question_number: 25
question_label: '25'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: true-false
choices:
- key: "T"
  text: "True"
- key: "F"
  text: "False"
correct_choice: "F"
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 389 / book p. 380)
has_diagram: false
---
## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

25. Euler's Method will always overestimate the solution of the differential equation $y' = 2y$ with initial condition $y(0) = 1$.

## Hint

Check the statement against the definition or identity it invokes, and look for a counterexample before accepting it.

## Solution

**False.** The solution is $y = e^{2x}$, which is convex ($y'' = 4e^{2x} > 0$), so its tangent line lies below the graph and each Euler step *underestimates*. With $h = 0.1$ the first step gives $y_1 = 1 + 0.2 = 1.2$, while $e^{0.2} \approx 1.2214$.
