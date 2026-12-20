---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q322"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.6, Problem Set 1.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps16"
question_number: 53
question_label: "53"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q322.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 98 / book p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Intermediate Value Theorem to prove that $(\cos t)t^3 + 6\sin^5 t - 3 = 0$ has a real solution between 0 and $2\pi$.

## Hint

Evaluate at $t = 0$ and $t = \pi/2$, where the trigonometric values are exact.

## Solution

Let $f(t) = (\cos t)t^3 + 6\sin^5 t - 3$, continuous on $[0, 2\pi]$. Then $f(0) = -3 < 0$ and $f(\pi/2) = 0 + 6 - 3 = 3 > 0$. The Intermediate Value Theorem gives $c \in (0, \pi/2) \subset (0, 2\pi)$ with $f(c) = 0$.
