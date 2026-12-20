---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q330"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 61
question_label: "61"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

A stretched elastic string covers the interval $[0, 1]$. The ends are released and the string contracts so that it covers the interval $[a, b]$, $a \ge 0$, $b \le 1$. Prove that this results in at least one point of the string being where it was originally. See Problem 59.

## Hint

Model the final position of the point originally at $t$ by a continuous function $g(t)$ with $g(0) = a$ and $g(1) = b$, and study $g(t) - t$.

## Solution

Let $g(t)$ be the final position of the point of the string that was originally at $t \in [0,1]$. Since the string is continuous, $g$ is continuous, and $g(0) = a \ge 0$, $g(1) = b \le 1$. Let $h(t) = g(t) - t$. Then $h(0) = a \ge 0$ and $h(1) = b - 1 \le 0$. By the Intermediate Value Theorem there is $c \in [0,1]$ with $h(c) = 0$, that is $g(c) = c$: the point originally at $c$ ends where it started.
