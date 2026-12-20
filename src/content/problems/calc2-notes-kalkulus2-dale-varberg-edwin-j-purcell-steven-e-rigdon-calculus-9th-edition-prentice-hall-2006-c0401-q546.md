---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q546"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 12
question_label: "7.7 Concepts Test 12"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

12. To evaluate $\int x^2\sqrt[3]{3-2x}\,dx$, let $u = \sqrt[3]{3-2x}$.

## Hint

Test the proposed method on the integral, or recall the relevant identity or theorem.

## Solution

With $u = \sqrt[3]{3-2x}$ we have $u^3 = 3-2x$, so $x = \frac{3-u^3}{2}$ and $dx = -\frac32 u^2\,du$. The integral becomes

$$\int \left(\frac{3-u^3}{2}\right)^2 u\left(-\frac32 u^2\right)du,$$

a polynomial in $u$, so the substitution succeeds. The assertion is true.
