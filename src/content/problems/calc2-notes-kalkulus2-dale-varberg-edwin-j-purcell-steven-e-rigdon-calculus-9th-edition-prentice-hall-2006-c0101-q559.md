---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q559
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 59
question_label: '59'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q559.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

Given that $f(0) = 1$ and $f'(0) = 2$, find $g'(0)$ where $g(x) = \cos f(x)$.

## Hint

Differentiate $g$ with the Chain Rule, then substitute $x = 0$.

## Solution

By the Chain Rule,

$$g'(x) = -\sin f(x) \cdot f'(x).$$

At $x = 0$:

$$g'(0) = -\sin f(0) \cdot f'(0) = -\sin(1) \cdot 2.$$

Therefore

$$g'(0) = -2\sin 1 \approx -1.683.$$
