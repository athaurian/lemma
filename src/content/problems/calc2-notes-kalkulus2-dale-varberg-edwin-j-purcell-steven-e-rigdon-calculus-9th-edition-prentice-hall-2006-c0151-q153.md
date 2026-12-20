---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q153
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Review and Preview Problems (Chapter 2)
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-rp2
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q153.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 159 / book p. 150)
has_diagram: false
---

## Problem

Find all points on the graph of $y = x + \sin x$ where the tangent line is parallel to the line $y = 2 + x$.

## Hint

Parallel lines have equal slopes, so require $y' = 1$.

## Solution

The line $y = 2 + x$ has slope $1$, so we need

$$y' = 1 + \cos x = 1 \iff \cos x = 0 \iff x = \frac{\pi}{2} + k\pi, \quad k \in \mathbb{Z}.$$

At these points $\sin x = (-1)^k$, so

$$y = \frac{\pi}{2} + k\pi + (-1)^k.$$

$$\boxed{\left(\frac{\pi}{2}+k\pi,\ \frac{\pi}{2}+k\pi+(-1)^k\right),\ k \in \mathbb{Z}}$$
