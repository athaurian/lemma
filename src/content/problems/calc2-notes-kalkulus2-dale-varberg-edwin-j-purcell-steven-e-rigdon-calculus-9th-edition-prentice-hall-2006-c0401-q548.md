---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q548"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 14
question_label: "7.7 Concepts Test 14"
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

14. To evaluate $\int \frac{1}{x^2\sqrt{9-x^2}}\,dx$, make a trigonometric substitution.

## Hint

Test the proposed method on the integral, or recall the relevant identity or theorem.

## Solution

The radical $\sqrt{9-x^2}$ calls for $x = 3\sin\theta$, which gives

$$\int\frac{3\cos\theta\,d\theta}{9\sin^2\theta\cdot 3\cos\theta} = \frac19\int\csc^2\theta\,d\theta = -\frac{\cot\theta}{9}+C = -\frac{\sqrt{9-x^2}}{9x}+C.$$

The assertion is true.
