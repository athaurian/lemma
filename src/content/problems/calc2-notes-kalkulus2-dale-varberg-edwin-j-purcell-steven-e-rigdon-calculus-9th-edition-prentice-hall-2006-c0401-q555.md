---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q555"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 21
question_label: "7.7 Concepts Test 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

21. To complete the square of $ax^2+bx$, add $(b/2)^2$.

## Hint

Look for the method that fits the integrand, or a counterexample to the general claim.

## Solution

Factoring out $a$, $ax^2+bx = a\left(x^2+\frac{b}{a}x\right)$, so we complete the square by adding $a\left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a}$, not $\left(\frac{b}{2}\right)^2$. For example $2x^2+4x+(4/2)^2 = 2x^2+4x+4$ is not a perfect square, while $2x^2+4x+2 = 2(x+1)^2$. The assertion is false (it is correct only when $a=1$).
