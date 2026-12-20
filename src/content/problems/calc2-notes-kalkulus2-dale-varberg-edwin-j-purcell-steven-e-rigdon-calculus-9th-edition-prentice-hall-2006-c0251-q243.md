---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q243"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 46
question_label: "4.7 Concepts Test 46"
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

The Parabolic Rule with $n = 10$ will give the exact value of $\int_0^5 x^3\,dx$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

For which polynomials is Simpson's Rule exact?

## Solution

**True.** The integrand is a cubic polynomial, and the Parabolic Rule (Simpson's Rule) is exact for every polynomial of degree at most $3$: its error term involves the fourth derivative, which vanishes. $n = 10$ is even, so the rule applies, and it returns $\frac{625}{4} = 156.25$.
