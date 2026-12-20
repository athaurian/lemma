---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q106"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 78
question_label: "4.4 Exercise 78"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Give an example to show that the accumulation function $G(x) = \int_a^x f(x)\,dx$ can be continuous even if $f$ is not continuous.

## Hint

Take a function with a jump at one point, for example $f(x) = 1$ for $x > 0$ and $f(x) = 0$ for $x \le 0$ on $[-1, 1]$.

## Solution

Take $[a,b] = [-1,1]$ and
$$f(x) = \begin{cases} 0, & x \le 0, \\ 1, & x > 0. \end{cases}$$
This $f$ is integrable but not continuous at $x = 0$ (it jumps from $0$ to $1$). The accumulation function is
$$G(x) = \int_{-1}^x f(t)\,dt = \begin{cases} 0, & -1 \le x \le 0, \\ x, & x > 0, \end{cases}$$
which is continuous on $[-1,1]$ (the two pieces agree at $x = 0$, where both equal $0$). In general, integrating an integrable function smooths it out: $G$ is always continuous, even when $f$ is not.
