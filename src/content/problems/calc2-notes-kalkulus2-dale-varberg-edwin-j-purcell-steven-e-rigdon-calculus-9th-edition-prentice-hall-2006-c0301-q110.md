---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q110"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q110.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.
$y = x^3$, $y = 0$, $x = 1$

## Hint

Integrate $x^3$ from 0 to 1 for the area, $x^4$ for $M_y$, and $x^6/2$ for $M_x$.

## Solution

The region is under $y = x^3$ from $x = 0$ to $x = 1$. Its area is

$$A = \int_0^1 x^3\,dx = \frac{1}{4}.$$

The moments are

$$M_y = \int_0^1 x\cdot x^3\,dx = \int_0^1 x^4\,dx = \frac{1}{5}, \qquad M_x = \frac{1}{2}\int_0^1 (x^3)^2\,dx = \frac{1}{2}\int_0^1 x^6\,dx = \frac{1}{14}.$$

Hence

$$\bar{x} = \frac{1/5}{1/4} = \frac{4}{5}, \qquad \bar{y} = \frac{1/14}{1/4} = \frac{2}{7}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(\frac{4}{5}, \frac{2}{7}\right)}$$
