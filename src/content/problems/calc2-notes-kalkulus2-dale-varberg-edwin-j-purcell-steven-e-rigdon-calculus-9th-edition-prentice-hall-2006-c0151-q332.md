---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q332
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q332.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A rectangle is to be inscribed in a semicircle of radius $r$, as shown in Figure 25. What are the dimensions of the rectangle if its area is to be maximized?

## Hint

With half-width $x$, the height is $\sqrt{r^{2} - x^{2}}$.

## Solution

Let the rectangle have half-width $x$ and height $y = \sqrt{r^{2} - x^{2}}$ (Figure 25), so $0 \le x \le r$ and

$$A(x) = 2x\sqrt{r^{2} - x^{2}}.$$

Maximize $A^{2} = 4x^{2}(r^{2} - x^{2})$ instead:

$$\frac{d}{dx}\left[x^{2}(r^{2} - x^{2})\right] = 2xr^{2} - 4x^{3} = 0 \implies x = \frac{r}{\sqrt{2}}.$$

At the endpoints $A = 0$, so this gives the maximum. The dimensions are

$$\boxed{\text{width } r\sqrt{2}, \qquad \text{height } \frac{r}{\sqrt{2}}},$$

with maximum area $r^{2}$.
