---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q310
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q310.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

A farmer wishes to fence off three identical adjoining rectangular pens (see Figure 22), each with 300 square feet of area. What should the width and length of each pen be so that the least amount of fence is required?

## Hint

For three pens in a row the fence is six segments of length $x$ and four of length $y$, with $xy = 300$.

## Solution

From Figure 22, each pen is $x$ wide and $y$ long. The fence consists of the top and bottom ($6x$) and the four vertical segments ($4y$):

$$F = 6x + 4y, \qquad xy = 300.$$

With $y = \frac{300}{x}$,

$$F(x) = 6x + \frac{1200}{x}, \qquad F'(x) = 6 - \frac{1200}{x^{2}} = 0 \implies x^{2} = 200.$$

So $x = 10\sqrt{2}$ and $y = \frac{300}{10\sqrt{2}} = 15\sqrt{2}$. Since $F''(x) = \frac{2400}{x^{3}} > 0$, this is a minimum, with

$$\boxed{x = 10\sqrt{2} \approx 14.14\ \text{ft}, \qquad y = 15\sqrt{2} \approx 21.21\ \text{ft}}.$$
