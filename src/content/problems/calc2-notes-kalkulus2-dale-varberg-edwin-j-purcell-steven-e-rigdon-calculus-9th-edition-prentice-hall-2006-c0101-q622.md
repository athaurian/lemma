---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q622
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q622.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

Suppose that $g(t) = at^2 + bt + c$ and $g(1) = 5$, $g'(1) = 3$, and $g''(1) = -4$. Find $a$, $b$, and $c$.

## Hint

Compute $g'$ and $g''$ first, then use the three given values as three equations in $a$, $b$, and $c$.

## Solution

$$g(t) = at^2 + bt + c, \qquad g'(t) = 2at + b, \qquad g''(t) = 2a$$

The three conditions give three equations. From $g''(1) = -4$:

$$2a = -4 \quad\Rightarrow\quad a = -2$$

From $g'(1) = 3$:

$$2a + b = 3 \quad\Rightarrow\quad -4 + b = 3 \quad\Rightarrow\quad b = 7$$

From $g(1) = 5$:

$$a + b + c = 5 \quad\Rightarrow\quad -2 + 7 + c = 5 \quad\Rightarrow\quad c = 0$$

Therefore $a = -2$, $b = 7$, $c = 0$, and $g(t) = -2t^2 + 7t$.
