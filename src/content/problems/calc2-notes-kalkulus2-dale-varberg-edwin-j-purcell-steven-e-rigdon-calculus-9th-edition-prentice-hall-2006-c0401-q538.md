---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q538"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 4
question_label: "7.7 Concepts Test 4"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

4. To evaluate $\int \frac{2x-3}{x^2-3x+5}\,dx$, begin by completing the square of the denominator.

## Hint

Look for the method that fits the integrand, or a counterexample to the general claim.

## Solution

The derivative of the denominator is $2x-3$, exactly the numerator. So the natural start is the substitution $u = x^2-3x+5$, which gives

$$\int\frac{2x-3}{x^2-3x+5}\,dx = \int\frac{du}{u} = \ln|x^2-3x+5|+C.$$

Completing the square is unnecessary here, so the assertion is false.
