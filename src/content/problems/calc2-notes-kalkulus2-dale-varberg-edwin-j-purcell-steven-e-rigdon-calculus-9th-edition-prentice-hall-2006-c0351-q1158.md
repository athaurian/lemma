---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1158
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 58
question_label: '58'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1158.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

58. Let $R$ be the region bounded by $y = \sin x$ and $y = \cos x$ between $x = -\pi/4$ and $x = 3\pi/4$. Find the volume of the solid obtained when $R$ is revolved about $x = -\pi/4$. Hint: Use cylindrical shells to write a single integral, make the substitution $u = x - \pi/4$, and apply symmetry properties.

## Hint

A shell at $x$ has radius $x + \pi/4$ and height $|\cos x - \sin x|$.

## Solution

Using cylindrical shells about $x = -\pi/4$:
$$V = 2\pi\int_{-\pi/4}^{3\pi/4}\left(x + \frac{\pi}{4}\right)|\cos x - \sin x|\,dx.$$
With $u = x - \pi/4$, $x + \pi/4 = u + \pi/2$ and $|\cos x - \sin x| = \sqrt{2}|\sin u|$:
$$V = 2\sqrt{2}\pi\int_{-\pi/2}^{\pi/2}\left(u + \frac{\pi}{2}\right)|\sin u|\,du = 2\sqrt{2}\pi\cdot\frac{\pi}{2}\int_{-\pi/2}^{\pi/2}|\sin u|\,du = 2\sqrt{2}\pi^2.$$
