---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q19"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 55
question_label: "4.3 Exercise 55"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 55-60, decide whether the given statement is true or false. Then justify your answer.

If $f$ is continuous and $f(x) \ge 0$ for all $x$ in $[a, b]$, then $\int_a^b f(x)\,dx \ge 0$.

## Hint

Compare $f$ with the zero function on $[a,b]$ and use monotonicity of the integral.

## Solution

**True.** Since $f(x) \ge 0$ on $[a,b]$, the Comparison Property (integrals preserve $\le$ between continuous functions) gives
$$\int_a^b f(x)\,dx \ge \int_a^b 0\,dx = 0.$$
Geometrically, the signed area under a nonnegative graph cannot be negative.
