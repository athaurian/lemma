---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q151
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Review and Preview Problems (Chapter 2)
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-rp2
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q151.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 159 / book p. 150)
has_diagram: false
---

## Problem

Find all points on the graph of $y = \tan^2 x$ where the tangent line is horizontal.

## Hint

A horizontal tangent means $y' = 0$.

## Solution

Differentiate:

$$y' = 2\tan x \sec^2 x.$$

Since $\sec^2 x = 1+\tan^2 x \ge 1$ is never zero, $y' = 0$ exactly when

$$\tan x = 0 \iff x = k\pi, \quad k \in \mathbb{Z}.$$

At these points $y = \tan^2(k\pi) = 0$, so the points are

$$\boxed{(k\pi, 0),\ k \in \mathbb{Z}}$$
