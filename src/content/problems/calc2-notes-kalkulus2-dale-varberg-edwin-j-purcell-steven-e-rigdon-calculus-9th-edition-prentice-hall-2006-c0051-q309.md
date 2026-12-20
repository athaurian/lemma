---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q309"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q309.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 98 / book p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

Let
$$f(x) = \begin{cases} x & \text{if } x \text{ is rational} \\ -x & \text{if } x \text{ is irrational} \end{cases}$$
Sketch the graph of this function as best you can and decide where it is continuous.

## Hint

The graph consists of points on the line $y = x$ and points on $y = -x$. Note that $|f(x)| = |x|$ and compare with problem 39 of Problem Set 1.1.

## Solution

The graph consists of the points of the line $y = x$ at rational $x$, together with the points of $y = -x$ at irrational $x$.

At $x = 0$: $|f(x) - 0| = |x| \to 0$, so $f$ is continuous at $0$.

At $a \ne 0$: along rationals $f(x) \to a$, along irrationals $f(x) \to -a$, and $a \ne -a$, so the limit does not exist. Hence $f$ is continuous only at $x = 0$.
