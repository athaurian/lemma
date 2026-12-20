---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q295"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Review and Preview Problems (Chapter 12)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review-preview"
question_number: 14
question_label: "Review and Preview 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q295.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 625 / book p. 616)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-14, find the maximum and minimum value of the function on the given interval. Use the Second Derivative Test to determine whether each stationary point is a maximum or a minimum.

$$f(x) = x^4-18x^3+113x^2-288x+252 \text{ on } [2,6]$$

## Hint

Factor $f'(x) = 2(2x-9)(x^2-9x+16)$.

## Solution

$$f'(x) = 4x^3-54x^2+226x-288 = 2(2x-9)(x^2-9x+16).$$

The stationary points in $[2,6]$ are $x = \frac{9}{2}$ and $x = \frac{9-\sqrt{17}}{2}$ (the root $\frac{9+\sqrt{17}}{2} \approx 6.56$ lies outside). With $f''(x) = 12x^2-108x+226$:

- $f''\left(\frac{9}{2}\right) = -\frac{17}{2} < 0$, so $x = \frac{9}{2}$ gives a maximum, $f = \frac{225}{16}$.
- $f''\left(\frac{9-\sqrt{17}}{2}\right) > 0$, so that point gives a minimum, $f = -4$.

Endpoints: $f(2) = f(6) = 0$. Hence on $[2,6]$ the maximum is $\frac{225}{16}$ and the minimum is $-4$.
