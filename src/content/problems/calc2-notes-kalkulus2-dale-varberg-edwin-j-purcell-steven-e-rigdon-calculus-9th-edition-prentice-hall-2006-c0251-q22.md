---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q22"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 58
question_label: "4.3 Exercise 58"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 55-60, decide whether the given statement is true or false. Then justify your answer.

If $f(x) \ge 0$ and $\int_a^b f(x)\,dx = 0$, then $f(x) = 0$ for all $x$ in $[a, b]$.

## Hint

For a continuous $f$ this follows by looking at a neighbourhood of a point where $f > 0$. But check whether the statement assumes continuity.

## Solution

**False as stated.** The statement omits continuity. Take $[a,b] = [-1,1]$ and
$$f(x) = \begin{cases} 1, & x = 0, \\ 0, & x \neq 0. \end{cases}$$
Then $f \ge 0$ and $f$ is integrable with $\int_{-1}^1 f(x)\,dx = 0$, but $f(0) = 1 \neq 0$.

If $f$ is also continuous the statement is true: were $f(c) > 0$ at some $c$, continuity would make $f > f(c)/2$ on a small interval around $c$, forcing $\int_a^b f > 0$. More generally, $\int_a^b f = 0$ with $f \ge 0$ forces $f$ to vanish wherever $f$ is continuous.
