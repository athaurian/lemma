---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q279
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q279.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Find, if possible, the (global) maximum and minimum values of the given function on the indicated interval.

$$g(x) = x^2 + \frac{16x^2}{(8 - x)^2} \text{ on } (8, \infty)$$

## Hint

After differentiating, factor $x$: the stationary point solves $(8 - x)^3 = -128$, i.e. $x = 8 + 4\sqrt[3]{2}$.

## Solution

$$g'(x) = 2x + \frac{32x(8 - x)^2 + 16x^2\cdot 2(8 - x)}{(8 - x)^4} = 2x + \frac{32x(8 - x) + 32x^2}{(8 - x)^3} = 2x + \frac{256x}{(8 - x)^3}.$$

$$g'(x) = 2x\left[1 + \frac{128}{(8 - x)^3}\right].$$

On $(8, \infty)$ we have $x > 0$, so $g' = 0$ requires

$$(8 - x)^3 = -128 \;\Longrightarrow\; 8 - x = -4\sqrt[3]{2} \;\Longrightarrow\; x = 8 + 4\sqrt[3]{2} \approx 13.04.$$

Since $(8-x)^3$ increases (from $-\infty$ to $0$) as $x$ runs over $(8,\infty)$, $g'$ changes from negative to positive at this point: it gives the global minimum.

At $x_0 = 8 + 4\sqrt[3]{2}$: $8 - x_0 = -4\sqrt[3]{2}$, so

$$g(x_0) = x_0^2\left(1 + \frac{16}{16\cdot 2^{2/3}}\right) = x_0^2\left(1 + 2^{-2/3}\right) \approx 277.15.$$

Moreover $g(x) \to \infty$ as $x \to 8^+$ and as $x \to \infty$. Hence

$$\boxed{\text{global minimum } 16\left(2 + \sqrt[3]{2}\right)^2\left(1 + 2^{-2/3}\right) \approx 277.15 \text{ at } x = 8 + 4\sqrt[3]{2}}$$

and there is no global maximum.
