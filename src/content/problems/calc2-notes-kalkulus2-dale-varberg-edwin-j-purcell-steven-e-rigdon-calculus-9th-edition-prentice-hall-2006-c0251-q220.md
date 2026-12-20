---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q220"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 23
question_label: "4.7 Concepts Test 23"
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

The antiderivatives of odd functions are even functions.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Show that $F(x) = \int_0^x f(t)\,dt$ is even when $f$ is odd.

## Solution

**True.** Let $f$ be odd and $F(x) = \int_0^x f(t)\,dt$. Substituting $u = -t$,
$$F(-x) = \int_0^{-x} f(t)\,dt = -\int_{-x}^0 f(t)\,dt = \int_0^x f(-u)\,du = \int_0^x f(u)\,du = F(x),$$
so $F$ is even. Every antiderivative is $F + C$, also even.
