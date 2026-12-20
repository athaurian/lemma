---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q020"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 20
question_label: "9.8 Exercise 20"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q020.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-24, find the Taylor series in $x - a$ through the term $(x - a)^3$.

20. $\sin x, a = \dfrac{\pi}{6}$

## Hint

Evaluate $\sin x$ and its first three derivatives at $a = \frac{\pi}{6}$ and insert them in the Taylor formula.

## Solution

For $f(x) = \sin x$ the derivatives are $f'(x) = \cos x$, $f''(x) = -\sin x$, and $f'''(x) = -\cos x$. At $a = \frac{\pi}{6}$,

$$f\left(\frac{\pi}{6}\right) = \frac{1}{2}, \qquad f'\left(\frac{\pi}{6}\right) = \frac{\sqrt{3}}{2}, \qquad f''\left(\frac{\pi}{6}\right) = -\frac{1}{2}, \qquad f'''\left(\frac{\pi}{6}\right) = -\frac{\sqrt{3}}{2}.$$

Therefore

$$\sin x = \frac{1}{2} + \frac{\sqrt{3}}{2}\left(x - \frac{\pi}{6}\right) - \frac{1}{4}\left(x - \frac{\pi}{6}\right)^2 - \frac{\sqrt{3}}{12}\left(x - \frac{\pi}{6}\right)^3 + \cdots$$
