---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q23"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 59
question_label: "4.3 Exercise 59"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 243)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 55-60, decide whether the given statement is true or false. Then justify your answer.

If $\int_a^b f(x)\,dx > \int_a^b g(x)\,dx$, then
$$\int_a^b [f(x) - g(x)]\,dx > 0.$$

## Hint

Use linearity of the integral: the integral of a difference is the difference of the integrals.

## Solution

**True.** By linearity of the definite integral,
$$\int_a^b [f(x) - g(x)]\,dx = \int_a^b f(x)\,dx - \int_a^b g(x)\,dx > 0,$$
because the first integral is larger than the second.
