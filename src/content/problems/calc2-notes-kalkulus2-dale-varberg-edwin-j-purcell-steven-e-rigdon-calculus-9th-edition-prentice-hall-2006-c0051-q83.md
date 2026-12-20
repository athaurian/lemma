---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q83"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.1, Problem Set 1.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps11"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 69 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Let
$$f(x) = \begin{cases} x & \text{if } x \text{ is rational} \\ -x & \text{if } x \text{ is irrational} \end{cases}$$
Find each value, if possible.
(a) $\lim_{x\to 0} f(x)$ (b) $\lim_{x\to 1} f(x)$

## Hint

In both cases $|f(x)| = |x|$. Compare that with the value the function would need to approach.

## Solution

(a) Since $|f(x)| = |x| \to 0$, the squeeze theorem gives $\lim_{x\to 0} f(x) = 0$.

(b) Along rational $x \to 1$ we get $f(x) = x \to 1$, while along irrational $x \to 1$ we get $f(x) = -x \to -1$. The two values differ, so $\lim_{x\to 1} f(x)$ does not exist.
