---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q540"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 6
question_label: "7.7 Concepts Test 6"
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

6. To evaluate $\int \frac{1}{\sqrt{4-5x^2}}\,dx$, make the substitution $u = \sqrt5\,x$.

## Hint

Test the proposed method on the integral, or recall the relevant identity or theorem.

## Solution

With $u = \sqrt5\,x$ we have $du = \sqrt5\,dx$ and $4-5x^2 = 4-u^2$, so

$$\int\frac{dx}{\sqrt{4-5x^2}} = \frac{1}{\sqrt5}\int\frac{du}{\sqrt{4-u^2}} = \frac{1}{\sqrt5}\arcsin\frac{u}{2}+C = \frac{1}{\sqrt5}\arcsin\frac{\sqrt5\,x}{2}+C.$$

The assertion is true.
