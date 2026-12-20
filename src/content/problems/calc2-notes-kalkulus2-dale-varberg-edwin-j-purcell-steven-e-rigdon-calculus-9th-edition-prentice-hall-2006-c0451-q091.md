---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q091"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 21
question_label: "8.5 Concepts Test 21"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

If $f$ is an even function and $\int_0^\infty f(x)\,dx$ converges, then $\int_{-\infty}^\infty f(x)\,dx$ converges.

## Hint

Use the substitution $x = -u$ on $(-\infty, 0]$.

## Solution

True. Since $f$ is even, with $x = -u$, $dx = -du$,

$$\int_{-\infty}^0 f(x)\,dx = \int_{\infty}^0 f(-u)(-du) = \int_0^\infty f(u)\,du,$$

which converges by hypothesis. Hence $\int_{-\infty}^\infty f = \int_{-\infty}^0 f + \int_0^\infty f$ converges (and equals $2\int_0^\infty f$).