---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q562"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 28
question_label: "7.7 Concepts Test 28"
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

28. The sine integral $\operatorname{Si}(x) = \int_0^x \frac{\sin t}{t}\,dt$ is an increasing function on the interval $[0,\infty)$.

## Hint

Look for the method that fits the integrand, or a counterexample to the general claim.

## Solution

By the Fundamental Theorem of Calculus, $\operatorname{Si}'(x) = \frac{\sin x}{x}$. On $(\pi,2\pi)$ we have $\sin x < 0$ and $x > 0$, so $\operatorname{Si}'(x) < 0$ there and $\operatorname{Si}$ is decreasing on that interval. The assertion is false.
