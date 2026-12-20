---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q090"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 20
question_label: "8.5 Concepts Test 20"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

If $f$ is continuous on $[0,\infty)$ and $\lim_{x\to\infty} f(x) = 0$, then $\int_0^\infty f(x)\,dx$ converges.

## Hint

A function can tend to $0$ while its integral diverges, like $1/x$.

## Solution

False. The limit at infinity says nothing about how fast $f$ decays. Take $f(x) = \frac{1}{x+1}$: it is continuous on $[0,\infty)$ and tends to $0$, but

$$\int_0^\infty \frac{dx}{x+1} = \lim_{b\to\infty}\ln(b+1) = \infty.$$