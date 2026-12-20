---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q840"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 40
question_label: "8.2 Exercise 40"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q840.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 1^+} \frac{\displaystyle\int_1^x \sin t \, dt}{x - 1}$$

## Hint

The numerator and denominator both tend to $0$, so apply l'Hôpital's Rule with the Fundamental Theorem of Calculus.

## Solution

As $x \to 1^+$, $\int_1^x \sin t\,dt \to 0$ and $x - 1 \to 0^+$, so the form is $0/0$. By l'Hôpital's Rule and the Fundamental Theorem of Calculus,

$$\lim_{x \to 1^+} \frac{\displaystyle\int_1^x \sin t \, dt}{x - 1} = \lim_{x \to 1^+} \frac{\sin x}{1} = \sin 1$$

$$\boxed{\sin 1}$$
