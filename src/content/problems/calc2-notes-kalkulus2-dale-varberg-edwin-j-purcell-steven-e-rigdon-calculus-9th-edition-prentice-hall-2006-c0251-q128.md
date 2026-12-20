---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q128"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 22
question_label: "4.5 Exercise 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q128.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-28, find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$g(y) = \cos 2y$; $[0,\pi]$

## Hint

$\cos 2y$ completes two periods on $[0,\pi]$, so the average is $0$.

## Solution

$$\bar g = \frac{1}{\pi}\int_0^{\pi}\cos 2y\,dy = \frac{1}{\pi}\left[\frac{\sin 2y}{2}\right]_0^{\pi} = 0.$$
Solve $\cos 2c = 0$ in $(0,\pi)$: $2c = \frac{\pi}{2},\frac{3\pi}{2}$, so $\boxed{c = \frac{\pi}{4},\ \frac{3\pi}{4}}$.
