---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q154
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Review and Preview Problems (Chapter 2)
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-rp2
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q154.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 159 / book p. 150)
has_diagram: false
---

## Problem

A rectangular box is to be made from a piece of cardboard 24 inches long and 9 inches wide by cutting out identical squares from the four corners and turning up the sides as in Figure 1. If $x$ is the length of the side of one of the squares that is cut out, what is the volume of the resulting box?

## Hint

Cutting out squares of side $x$ shortens each base side by $2x$, and the height of the box is $x$.

## Solution

After removing squares of side $x$ at each corner, the base of the box measures $(24-2x)$ by $(9-2x)$ inches, and the height is $x$. Hence

$$V(x) = x(24-2x)(9-2x).$$

Since both base dimensions must be positive, $0 < x < 4.5$. Expanding,

$$V(x) = 216x - 66x^2 + 4x^3, \qquad 0 < x < 4.5.$$

$$\boxed{V(x) = x(24-2x)(9-2x),\quad 0 < x < \tfrac{9}{2}}$$
