---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1054
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 54
question_label: '54'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1054.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

54. Call the graph of $y = b - a\cosh(x/a)$ an inverted catenary and imagine it to be an arch sitting on the $x$-axis. Show that if the width of this arch along the $x$-axis is $2a$ then each of the following is true.
(a) $b = a\cosh 1 \approx 1.54308a$
(b) The height of the arch is approximately $0.54308a$.
(c) The height of an arch of width 48 is approximately 13.

## Hint

The arch meets the $x$-axis at $x = \pm a$; use $y(\pm a) = 0$ to find $b$, then the height is $y(0)$.

## Solution

(a) Since the arch sits on the $x$-axis and has width $2a$, $y(\pm a) = 0$:
$$0 = b - a\cosh 1 \implies b = a\cosh 1 \approx 1.54308a.$$
(b) The height is
$$y(0) = b - a\cosh 0 = a(\cosh 1 - 1) \approx 0.54308a.$$
(c) Width $48$ means $2a = 48$, so $a = 24$, and the height is
$$24(\cosh 1 - 1) \approx 13.03 \approx 13.$$
