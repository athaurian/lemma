---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1059
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 59
question_label: '59'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1059.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

59. Show that the area under the curve $y = \cosh t$, $0 \le t \le x$, is numerically equal to its arc length.

## Hint

Area is $\int_0^x \cosh t\,dt$; arc length is $\int_0^x\sqrt{1 + \sinh^2 t}\,dt$.

## Solution

The area is
$$A = \int_0^x \cosh t\,dt = \sinh x.$$
The arc length is
$$L = \int_0^x\sqrt{1 + (\sinh t)^2}\,dt = \int_0^x \cosh t\,dt = \sinh x.$$
Thus $A = L = \sinh x$.
