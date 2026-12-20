---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q20"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 56
question_label: "4.3 Exercise 56"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 55-60, decide whether the given statement is true or false. Then justify your answer.

If $\int_a^b f(x)\,dx \ge 0$, then $f(x) \ge 0$ for all $x$ in $[a, b]$.

## Hint

A positive area can hide a negative part of the graph. Try an odd function on a symmetric interval.

## Solution

**False.** On $[-1, 1]$ take $f(x) = x$. Then
$$\int_{-1}^1 x\,dx = \left[\frac{x^2}{2}\right]_{-1}^1 = 0 \ge 0,$$
but $f(-1) = -1 < 0$. The integral only measures net signed area, so a function that dips below the axis can still have a nonnegative integral.
