---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q327"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 58
question_label: "58"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 99 / book p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $f$ is continuous at $c$ and $f(c) > 0$ there is an interval $(c - \delta, c + \delta)$ such that $f(x) > 0$ on this interval.

## Hint

Use the definition of continuity with $\varepsilon = f(c)/2$.

## Solution

Since $f(c) > 0$, take $\varepsilon = \dfrac{f(c)}{2} > 0$. By continuity at $c$ there is $\delta > 0$ such that $|x - c| < \delta$ implies $|f(x) - f(c)| < \varepsilon$. Then
$$f(x) > f(c) - \varepsilon = \frac{f(c)}{2} > 0$$
for every $x \in (c - \delta, c + \delta)$.
