---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q309
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q309.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

A farmer wishes to fence off two identical adjoining rectangular pens, each with 900 square feet of area, as shown in Figure 21. What are $x$ and $y$ so that the least amount of fence is required?

## Hint

Figure 21 shows two pens side by side, so the fence is four segments of length $x$ and three of length $y$.

## Solution

From Figure 21, each pen is $x$ wide and $y$ tall, and the total fence is the top and bottom ($4x$) plus the two outer sides and the middle divider ($3y$):

$$F = 4x + 3y, \qquad xy = 900.$$

Substituting $y = \frac{900}{x}$:

$$F(x) = 4x + \frac{2700}{x}, \qquad F'(x) = 4 - \frac{2700}{x^{2}} = 0 \implies x^{2} = 675.$$

So $x = 15\sqrt{3}$ and $y = \frac{900}{15\sqrt{3}} = 20\sqrt{3}$. Since $F''(x) = \frac{5400}{x^{3}} > 0$, this is a minimum, with

$$\boxed{x = 15\sqrt{3} \approx 25.98\ \text{ft}, \qquad y = 20\sqrt{3} \approx 34.64\ \text{ft}}.$$
