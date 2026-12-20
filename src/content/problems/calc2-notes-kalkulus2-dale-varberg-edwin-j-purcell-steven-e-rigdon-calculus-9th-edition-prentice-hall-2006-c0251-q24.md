---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q24"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 60
question_label: "4.3 Exercise 60"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 243)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 55-60, decide whether the given statement is true or false. Then justify your answer.

If $f$ and $g$ are continuous and $f(x) > g(x)$ for all $x$ in $[a, b]$, then
$$\left|\int_a^b f(x)\,dx\right| > \left|\int_a^b g(x)\,dx\right|.$$

## Hint

$f > g$ only forces $\int f > \int g$. Absolute values can reverse the conclusion when the integrals have opposite signs.

## Solution

**False.** On $[0,1]$ take $f(x) = 2x - 1$ and $g(x) = -2$. Then $f(x) \ge -1 > -2 = g(x)$ for all $x$, but
$$\int_0^1 f(x)\,dx = 0, \qquad \int_0^1 g(x)\,dx = -2,$$
so $\left|\int_0^1 f\right| = 0$ is not greater than $\left|\int_0^1 g\right| = 2$.

What $f > g$ does imply is $\int_a^b f > \int_a^b g$, without absolute values.
