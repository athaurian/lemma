---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q456
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q456.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

Show that $f(x) = 2x^3 - 9x^2 + 1 = 0$ has exactly one solution on each of the intervals $(-1,0)$, $(0,1)$, and $(4,5)$. Hint: Apply Problem 33.

## Hint

Evaluate $f$ at the endpoints of each interval to see the signs alternate, and check $f'(x) = 6x(x-3) \ne 0$ on those intervals.

## Solution

$$f(-1) = -10, \quad f(0) = 1, \quad f(1) = -6, \quad f(4) = -15, \quad f(5) = 26.$$
So $f$ changes sign on each of $[-1,0]$, $[0,1]$ and $[4,5]$. Also
$$f'(x) = 6x^2 - 18x = 6x(x-3)$$
vanishes only at $x = 0$ and $x = 3$, which lie in none of the open intervals $(-1,0)$, $(0,1)$, $(4,5)$. By Problem 33 (applied to $f$ on each interval), $f(x) = 0$ has exactly one solution on each of them.

$$\boxed{f(-1)<0<f(0), \ f(0)>0>f(1), \ f(4)<0<f(5), \text{ and } f' \ne 0 \text{ on each interval}}$$
