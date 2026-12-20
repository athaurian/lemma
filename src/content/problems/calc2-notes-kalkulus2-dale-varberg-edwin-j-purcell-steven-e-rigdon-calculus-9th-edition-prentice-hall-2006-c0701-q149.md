---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q149"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 45
question_label: "13.7 Exercise 45"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q149.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 722)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the random variables $(X,Y)$ have joint PDF

$$f(x,y) = \begin{cases} \frac{3}{256}(x^2 + y^2), & \text{if } 0 \le x \le y,\ 0 \le y \le 4 \\ 0, & \text{otherwise} \end{cases}$$

Find each of the following:

(a) $P(X > 2)$  (b) $P(X + Y \le 4)$  (c) $E(X + Y)$

## Hint

The support is the triangle $0 \le x \le y \le 4$. For (b) split the triangle along the line $x + y = 4$.

## Solution

The support is the triangle with vertices $(0,0)$, $(4,4)$, $(0,4)$.

**(a)** For $X > 2$ we need $2 \le x \le y \le 4$:

$$P(X > 2) = \frac{3}{256}\int_2^4\int_x^4 (x^2 + y^2)\,dy\,dx.$$

The computation gives $\frac{3}{256}\cdot\frac{112}{3} = \frac{7}{16}$.

**(b)** The line $x + y = 4$ meets $y = x$ at $(2,2)$ and $x = 0$ at $(0,4)$. On the part with $0 \le y \le 2$ we have $0 \le x \le y$. On the part with $2 \le y \le 4$ we have $0 \le x \le 4 - y$:

$$P(X + Y \le 4) = \frac{3}{256}\left[\int_0^2\int_0^y (x^2+y^2)\,dx\,dy + \int_2^4\int_0^{4-y} (x^2+y^2)\,dx\,dy\right] = \frac{3}{256}\cdot\frac{64}{3} = \frac{1}{4}.$$

**(c)** 

$$E(X+Y) = \frac{3}{256}\int_0^4\int_0^y (x+y)(x^2+y^2)\,dx\,dy = \frac{3}{256}\cdot\frac{1280}{3} = 5.$$

So $P(X > 2) = \frac{7}{16}$, $P(X + Y \le 4) = \frac{1}{4}$, and $E(X + Y) = 5$.
