---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q428
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q428.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 127 / book p. 118)"
has_diagram: false
---

## Problem

Let $f(x) = x - \sin x$. Find all points on the graph of $y = f(x)$ where the tangent line is horizontal. Find all points on the graph of $y = f(x)$ where the tangent line has slope 2.

## Hint

Solve $f'(x) = 1 - \cos x = 0$ for horizontal tangents, and $1 - \cos x = 2$ for slope 2.

## Solution

$$f'(x) = 1 - \cos x.$$

A horizontal tangent occurs when $1 - \cos x = 0$, so $\cos x = 1$ and $x = 2k\pi$. Since $f(2k\pi) = 2k\pi$, the points are
$$(2k\pi, 2k\pi) \quad \text{for every integer } k.$$

For slope 2, $1 - \cos x = 2$, so $\cos x = -1$ and $x = \pi + 2k\pi$. Since $f(\pi + 2k\pi) = \pi + 2k\pi$, the points are
$$(\pi + 2k\pi, \pi + 2k\pi) \quad \text{for every integer } k.$$
