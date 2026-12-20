---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q542"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 8
question_label: "7.7 Concepts Test 8"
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

8. To evaluate $\int \frac{t^4}{t^2-1}\,dt$, use integration by parts.

## Hint

Look for the method that fits the integrand, or a counterexample to the general claim.

## Solution

The integrand is an improper rational function, so the first step is division:

$$\frac{t^4}{t^2-1} = t^2+1+\frac{1}{t^2-1},$$

and then $\frac{1}{t^2-1} = \frac{1/2}{t-1}-\frac{1/2}{t+1}$ by partial fractions. Integration by parts is not the appropriate method, so the assertion is false.
