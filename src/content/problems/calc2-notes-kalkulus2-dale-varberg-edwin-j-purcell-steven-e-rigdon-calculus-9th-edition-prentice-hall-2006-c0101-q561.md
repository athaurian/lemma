---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q561
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 61
question_label: '61'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q561.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

Given that $f(1) = 2$, $f'(1) = -1$, $g(1) = 0$ and $g'(1) = 1$, find $F'(1)$ where $F(x) = f(x)\cos g(x)$.

## Hint

Apply the Product Rule and the Chain Rule to $\cos g(x)$, then use the given values.

## Solution

By the Product Rule,

$$F'(x) = f'(x)\cos g(x) + f(x) \cdot D_x(\cos g(x)).$$

Since $D_x(\cos g(x)) = -\sin g(x) \cdot g'(x)$,

$$F'(x) = f'(x)\cos g(x) - f(x)\sin g(x) \, g'(x).$$

At $x = 1$, using $f(1) = 2$, $f'(1) = -1$, $g(1) = 0$ and $g'(1) = 1$:

$$F'(1) = (-1)\cos 0 - 2\sin 0 \cdot 1 = -1 - 0 = -1.$$

Therefore

$$F'(1) = -1.$$
