---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q229"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 52
question_label: "Sample Test 52"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q229.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Newton's Method to find the solution of $x - \tan x = 0$ in the interval $(\pi, 2\pi)$ accurate to four decimal places. Hint: Sketch graphs of $y = x$ and $y = \tan x$ using the same axes to get a good initial guess for $x_1$.

## Hint

The root lies in $(\pi, \frac{3\pi}{2})$; use $x_1 = 4.5$.

## Solution

On $(\pi, \frac{3\pi}2)$, $\tan x$ rises from $0$ to $+\infty$ while $y = x$ is about $4.7$, so the intersection is near $x = 4.5$. Let $f(x) = x - \tan x$ and $f'(x) = 1 - \sec^2x = -\tan^2x$. Then
$$x_{n+1} = x_n + \frac{x_n - \tan x_n}{\tan^2 x_n}.$$
Starting from $x_1 = 4.5$:
$$x_2 \approx 4.49361,\quad x_3 \approx 4.49341,\quad x_4 \approx 4.49341.$$
Hence
$$\boxed{x \approx 4.4934}$$
to four decimal places.
