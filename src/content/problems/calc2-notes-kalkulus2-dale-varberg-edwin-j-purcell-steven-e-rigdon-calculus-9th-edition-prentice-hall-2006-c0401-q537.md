---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q537"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 3
question_label: "7.7 Concepts Test 3"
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

3. To evaluate $\int \frac{x^3}{9+x^4}\,dx$, make the substitution $u = x^2$.

## Hint

Test the proposed method on the integral, or recall the relevant identity or theorem.

## Solution

With $u = x^2$ we have $du = 2x\,dx$ and $x^3\,dx = x^2\cdot x\,dx = \frac12 u\,du$, so

$$\int \frac{x^3}{9+x^4}\,dx = \frac12\int\frac{u}{9+u^2}\,du.$$

Then $w = 9+u^2$ gives $\frac14\ln(9+u^2)+C = \frac14\ln(9+x^4)+C$. The substitution does work (although $w = 9+x^4$ would be shorter), so the assertion is true.
