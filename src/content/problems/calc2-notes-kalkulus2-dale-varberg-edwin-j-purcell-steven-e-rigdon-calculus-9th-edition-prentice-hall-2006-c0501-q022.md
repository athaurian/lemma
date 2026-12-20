---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q022"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 22
question_label: "9.8 Exercise 22"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q022.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-24, find the Taylor series in $x - a$ through the term $(x - a)^3$.

22. $\tan x, a = \dfrac{\pi}{4}$

## Hint

Differentiate $\tan x$ three times, evaluate at $a = \frac{\pi}{4}$, and use $\tan \frac{\pi}{4} = 1$ and $\sec^2 \frac{\pi}{4} = 2$.

## Solution

For $f(x) = \tan x$,

$$f'(x) = \sec^2 x, \qquad f''(x) = 2\sec^2 x \tan x, \qquad f'''(x) = 4\sec^2 x \tan^2 x + 2\sec^4 x.$$

At $a = \frac{\pi}{4}$ we have $\tan a = 1$ and $\sec^2 a = 2$, so

$$f(a) = 1, \qquad f'(a) = 2, \qquad f''(a) = 2 \cdot 2 \cdot 1 = 4, \qquad f'''(a) = 4 \cdot 2 \cdot 1 + 2 \cdot 4 = 16.$$

Therefore

$$
\begin{aligned}
\tan x &= 1 + 2\left(x - \frac{\pi}{4}\right) + \frac{4}{2}\left(x - \frac{\pi}{4}\right)^2 + \frac{16}{6}\left(x - \frac{\pi}{4}\right)^3 + \cdots \\
&= 1 + 2\left(x - \frac{\pi}{4}\right) + 2\left(x - \frac{\pi}{4}\right)^2 + \frac{8}{3}\left(x - \frac{\pi}{4}\right)^3 + \cdots
\end{aligned}
$$
