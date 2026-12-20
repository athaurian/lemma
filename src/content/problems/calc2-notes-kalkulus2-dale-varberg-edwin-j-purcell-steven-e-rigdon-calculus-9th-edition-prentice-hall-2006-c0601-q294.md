---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q294"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Review and Preview Problems (Chapter 12)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review-preview"
question_number: 13
question_label: "Review and Preview 13"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q294.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 625 / book p. 616)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-14, find the maximum and minimum value of the function on the given interval. Use the Second Derivative Test to determine whether each stationary point is a maximum or a minimum.

$$f(x) = 3x-(x-1)^3 \text{ on } [0,4]$$

## Hint

$f'(x) = 3-3(x-1)^2$.

## Solution

$f'(x) = 3-3(x-1)^2 = 0$ gives $x = 0$ or $x = 2$. Also $f''(x) = -6(x-1)$, so $f''(0) = 6 > 0$ (local minimum) and $f''(2) = -6 < 0$ (local maximum).

Compare with the endpoints:

$$f(0) = 1, \quad f(2) = 5, \quad f(4) = 12-27 = -15.$$

Hence the maximum on $[0,4]$ is $5$ at $x=2$ and the minimum is $-15$ at $x=4$.
