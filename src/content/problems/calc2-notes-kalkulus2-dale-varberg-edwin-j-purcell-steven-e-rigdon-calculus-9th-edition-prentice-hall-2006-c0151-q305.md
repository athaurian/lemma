---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q305
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q305.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

Find the volume of the largest open box that can be made from a piece of cardboard 24 inches square by cutting equal squares from the corners and turning up the sides (see Example 1).

## Hint

If the corner squares have side $x$, the box has base $(24 - 2x)^{2}$ and height $x$.

## Solution

Cut squares of side $x$ from each corner, so $0 \le x \le 12$. The box has base $(24 - 2x)$ by $(24 - 2x)$ and height $x$, hence

$$V(x) = x(24 - 2x)^{2} = 4x^{3} - 96x^{2} + 576x.$$

Differentiating,

$$V'(x) = (24 - 2x)^{2} - 4x(24 - 2x) = (24 - 2x)(24 - 6x).$$

So $V'(x) = 0$ at $x = 12$ (where $V = 0$) and $x = 4$. Since $V(0) = V(12) = 0$ and $V(4) > 0$, the maximum is at $x = 4$:

$$V(4) = 4 \cdot 16^{2} = \boxed{1024\ \text{in}^{3}}.$$
