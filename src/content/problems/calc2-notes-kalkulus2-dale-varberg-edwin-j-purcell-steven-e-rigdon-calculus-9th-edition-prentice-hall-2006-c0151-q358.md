---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q358
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 62
question_label: '62'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q358.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 186 / book p. 177)
has_diagram: false
---

## Problem

For the price function defined by

$$p(x) = \left(182 - \frac{x}{36}\right)^{1/2}$$

find the number of units $x_{1}$ that makes the total revenue a maximum and state the maximum possible revenue. What is the marginal revenue when the optimum number of units, $x_{1}$, is sold?

## Hint

Maximize $R(x) = x\left(182 - \frac{x}{36}\right)^{1/2}$ on $0 \le x \le 6552$.

## Solution

The revenue is

$$R(x) = x\left(182 - \frac{x}{36}\right)^{1/2}, \qquad 0 \le x \le 6552.$$

$$R'(x) = \left(182 - \frac{x}{36}\right)^{1/2} - \frac{x}{72}\left(182 - \frac{x}{36}\right)^{-1/2} = \frac{182 - \frac{x}{24}}{\sqrt{182 - \frac{x}{36}}}.$$

$R'(x) = 0$ gives $x = 24 \cdot 182 = 4368$. Since $R(0) = R(6552) = 0$ and $R(4368) > 0$, this is the maximum. Then

$$\boxed{x_{1} = 4368},$$

and

$$R(4368) = 4368\sqrt{\frac{182}{3}} = 1456\sqrt{546} \approx \boxed{34{,}022},$$

so the maximum revenue is about $34{,}022$ dollars. Since $x_{1}$ is a critical point of $R$,

$$\boxed{R'(4368) = 0}.$$
