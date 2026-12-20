---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q230
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Prove that a cubic function has exactly one point of inflection.

## Hint

The second derivative of a cubic is linear, and a linear function has exactly one zero, where it changes sign.

## Solution

Let $f(x) = ax^3 + bx^2 + cx + d$ with $a \neq 0$. Then

$$f'(x) = 3ax^2 + 2bx + c, \qquad f''(x) = 6ax + 2b.$$

The equation $f''(x) = 0$ has exactly one solution, $x = -\tfrac{b}{3a}$. Since $f''$ is linear with nonzero slope $6a$, it is negative on one side of that point and positive on the other, so the concavity changes there. Therefore the graph has exactly one inflection point, namely $\left(-\tfrac{b}{3a}, f\left(-\tfrac{b}{3a}\right)\right)$. $\blacksquare$
