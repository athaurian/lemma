---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q551"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 17
question_label: "7.7 Concepts Test 17"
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

17. $\frac{x^2}{x^2-1}$ can be expressed in the form $\frac{A}{x-1}+\frac{B}{x+1}$.

## Hint

Look for the method that fits the integrand, or a counterexample to the general claim.

## Solution

The fraction is improper (numerator and denominator have the same degree), so it must be divided first:

$$\frac{x^2}{x^2-1} = 1+\frac{1}{x^2-1} = 1+\frac{1/2}{x-1}-\frac{1/2}{x+1}.$$

Trying $\frac{A}{x-1}+\frac{B}{x+1}$ alone would give $x^2 = A(x+1)+B(x-1)$, impossible since the right side has degree at most 1. The assertion is false.
