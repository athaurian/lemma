---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q554"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 20
question_label: "7.7 Concepts Test 20"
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

20. $\frac{x+2}{x^2(x^2-1)}$ can be expressed in the form $\frac{A}{x^2}+\frac{B}{x-1}+\frac{C}{x+1}$.

## Hint

Look for the method that fits the integrand, or a counterexample to the general claim.

## Solution

Since $x$ is a repeated linear factor, the full decomposition requires a term for each power of $x$:

$$\frac{x+2}{x^2(x^2-1)} = \frac{A}{x}+\frac{B}{x^2}+\frac{C}{x-1}+\frac{D}{x+1}.$$

The proposed form omits the $A/x$ term: writing it over the common denominator gives a numerator $(B+C)x^3+(A+B-C)x^2-A$, which can never equal $x+2$ because it has no linear term. The assertion is false.
