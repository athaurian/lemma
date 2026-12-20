---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q047
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 47
question_label: '47'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

Show that for every $a$ the linear approximation $L(x)$ to the function $f(x) = x^2$ at $a$ satisfies $L(x) \le f(x)$ for all $x$.

## Hint

$L(x) = a^2 + 2a(x - a)$, so $f(x) - L(x) = (x - a)^2 \ge 0$.

## Solution

For $f(x) = x^2$,

$$L(x) = a^2 + 2a(x - a).$$

Then

$$f(x) - L(x) = x^2 - a^2 - 2a(x - a) = x^2 - 2ax + a^2 = (x - a)^2 \ge 0,$$

so $L(x) \le f(x)$ for all $x$, with equality only at $x = a$. This reflects the convexity of the parabola: every tangent line lies below the graph.
