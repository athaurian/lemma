---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q325
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 29
question_label: '29'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q325.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

A wire of length 100 centimeters is cut into two pieces, one is bent to form a square, and the other is bent to form an equilateral triangle. Where should the cut be made if (a) the sum of the two areas is to be a minimum, (b) a maximum? (Allow the possibility of no cut.)

## Hint

If the square uses $x$ centimeters, its area is $x^{2}/16$ and the triangle's area is $\frac{\sqrt{3}}{36}(100 - x)^{2}$.

## Solution

Let $x$ be the length of the piece bent into the square, so $100 - x$ forms the triangle. The square has side $\frac{x}{4}$ and the triangle has side $\frac{100 - x}{3}$, so

$$A(x) = \frac{x^{2}}{16} + \frac{\sqrt{3}}{4}\left(\frac{100 - x}{3}\right)^{2} = \frac{x^{2}}{16} + \frac{\sqrt{3}(100 - x)^{2}}{36}, \qquad 0 \le x \le 100.$$

$$A'(x) = \frac{x}{8} - \frac{\sqrt{3}(100 - x)}{18} = 0 \implies x = \frac{400\sqrt{3}}{9 + 4\sqrt{3}} \approx 43.50.$$

Since $A''(x) = \frac{1}{8} + \frac{\sqrt{3}}{18} > 0$, this is the minimum:

(a) Cut at

$$\boxed{x = \frac{400\sqrt{3}}{9 + 4\sqrt{3}} \approx 43.5\ \text{cm}}$$

for the square piece, with minimum area $A \approx 271.9\ \text{cm}^{2}$.

For the maximum, compare the endpoints: $A(0) = \frac{2500\sqrt{3}}{9} \approx 481.1$ and $A(100) = 625$. So

(b) $\boxed{x = 100}$, that is, make no cut and bend the whole wire into the square, giving area $625\ \text{cm}^{2}$.
