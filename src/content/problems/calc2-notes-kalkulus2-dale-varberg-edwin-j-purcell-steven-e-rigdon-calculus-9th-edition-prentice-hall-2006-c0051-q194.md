---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q194"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.4, Problem Set 1.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps14"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 86 / book p. 77)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that $\lim_{t\to c}\cos t = \cos c$ using an argument similar to the one used in the proof that $\lim_{t\to c}\sin t = \sin c$.

## Hint

Write $t = c + h$ with $h \to 0$ and expand $\cos(c + h)$ with the addition identity. Use the special limits $\lim_{h\to 0}\cos h = 1$ and $\lim_{h\to 0}\sin h = 0$.

## Solution

Let $h = t - c$, so that $h \to 0$ as $t \to c$. By the addition identity,
$$\lim_{t\to c}\cos t = \lim_{h\to 0}\cos(c + h) = \lim_{h\to 0}(\cos c\cos h - \sin c\sin h) = \cos c\cdot 1 - \sin c\cdot 0 = \cos c.$$
