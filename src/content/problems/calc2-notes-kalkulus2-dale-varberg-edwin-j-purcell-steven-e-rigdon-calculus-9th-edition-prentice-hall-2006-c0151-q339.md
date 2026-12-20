---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q339
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 43
question_label: '43'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q339.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 185 / book p. 176)
has_diagram: false
---

## Problem

A covered box is to be made from a rectangular sheet of cardboard measuring 5 feet by 8 feet. This is done by cutting out the shaded regions of Figure 29 and then folding on the dotted lines. What are the dimensions $x$, $y$, and $z$ that maximize the volume?

## Hint

Figure 29 shows a net with a central rectangle $y$ by $z$, two flaps of depth $x$ above and below it, and strips of width $x$ at the sides, so $y + 2x = 8$ and $z + 2x = 5$.

## Solution

In Figure 29 the sheet is 8 feet wide and 5 feet high. The central rectangle is $y$ by $z$, with $x$-wide strips on all four sides (the four corner squares of side $x$ are cut away). Hence

$$y + 2x = 8, \qquad z + 2x = 5, \qquad 0 < x < \frac{5}{2}.$$

The volume of the box is

$$V(x) = xyz = x(8 - 2x)(5 - 2x) = 40x - 26x^{2} + 4x^{3}.$$

$$V'(x) = 40 - 52x + 12x^{2} = 4(3x^{2} - 13x + 10) = 4(3x - 10)(x - 1).$$

So $x = 1$ or $x = \frac{10}{3}$, and only $x = 1$ is in the interval. Since $V(0) = V\left(\frac{5}{2}\right) = 0$ and $V(1) = 18$, the maximum is at

$$\boxed{x = 1\ \text{ft}, \quad y = 6\ \text{ft}, \quad z = 3\ \text{ft}},$$

with maximum volume $18\ \text{ft}^{3}$.
