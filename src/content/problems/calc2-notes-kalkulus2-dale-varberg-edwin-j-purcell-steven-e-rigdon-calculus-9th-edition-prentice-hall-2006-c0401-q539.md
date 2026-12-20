---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q539"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 5
question_label: "7.7 Concepts Test 5"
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
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

5. To evaluate $\int \frac{3}{x^2-3x+5}\,dx$, begin by completing the square of the denominator.

## Hint

Test the proposed method on the integral, or recall the relevant identity or theorem.

## Solution

Here $x^2-3x+5 = \left(x-\frac32\right)^2+\frac{11}{4}$, and the constant numerator leaves no derivative to exploit. Completing the square gives an arctangent:

$$3\int\frac{dx}{\left(x-\frac32\right)^2+\frac{11}{4}} = \frac{6}{\sqrt{11}}\arctan\frac{2x-3}{\sqrt{11}}+C.$$

The assertion is true.
