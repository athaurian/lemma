---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q242"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 45
question_label: "4.7 Concepts Test 45"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The Trapezoidal Rule with $n = 10$ will give an estimate for $\int_0^5 x^3\,dx$ that is smaller than the true value.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Is $x^3$ concave up on $[0,5]$?

## Solution

**False.** On $[0,5]$, $f(x) = x^3$ is concave up ($f'' = 6x \ge 0$), so each chord lies above the graph and the Trapezoidal Rule overestimates. Indeed with $n = 10$ the trapezoidal estimate is $157.8125$, larger than the true value $\int_0^5 x^3\,dx = \frac{625}{4} = 156.25$.
