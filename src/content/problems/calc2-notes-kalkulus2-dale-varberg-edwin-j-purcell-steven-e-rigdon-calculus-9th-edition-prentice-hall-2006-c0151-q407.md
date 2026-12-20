---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q407
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 41
question_label: '41'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Show that the curve $y = ax^3 + bx^2 + cx + d$ where $a \ne 0$, has exactly one inflection point.

## Hint

Compute $y''$: it is linear, so it has exactly one zero, and a linear function changes sign at its zero.

## Solution

$$y' = 3ax^2 + 2bx + c, \qquad y'' = 6ax + 2b.$$
Since $a \ne 0$, $y''$ is a nonconstant linear function, so it has exactly one zero,
$$x_0 = -\frac{b}{3a},$$
and $y''$ changes sign across $x_0$ (from one sign to the other, because its slope $6a$ is nonzero). Hence the concavity changes exactly once, at
$$\left(-\frac{b}{3a},\ y\left(-\frac{b}{3a}\right)\right),$$
which is therefore the unique inflection point.

$$\boxed{y'' = 6ax + 2b \text{ has the single sign-changing zero } x_0 = -\frac{b}{3a}}$$
