---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q438
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q438.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$C(\theta) = \csc\theta; \quad [-\pi,\pi]$$

## Hint

$\csc\theta = 1/\sin\theta$ is undefined where $\sin\theta = 0$. Is such a point inside $[-\pi,\pi]$?

## Solution

$C(\theta) = \csc\theta = \frac{1}{\sin\theta}$ is undefined at $\theta = 0 \in [-\pi,\pi]$ (and has vertical asymptotes there). It is not continuous on the closed interval, so the Mean Value Theorem does not apply.

Sketch: four branches between the asymptotes at $-\pi, 0, \pi$, each shaped like a U (above the axis) or an inverted U (below).

$$\boxed{\text{MVT does not apply: } \csc\theta \text{ is not continuous at } \theta = 0}$$
