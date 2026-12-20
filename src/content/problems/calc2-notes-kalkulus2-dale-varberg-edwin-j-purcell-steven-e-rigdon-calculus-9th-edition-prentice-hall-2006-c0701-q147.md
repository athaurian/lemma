---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q147"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 43
question_label: "13.7 Exercise 43"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q147.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 722)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the random variables $(X,Y)$ have joint PDF

$$f(x,y) = \begin{cases} ky, & \text{if } 0 \le x \le 12,\ 0 \le y \le x \\ 0, & \text{otherwise} \end{cases}$$

Find each of the following:

(a) $k$  (b) $P(Y > 4)$  (c) $E(X)$

## Hint

First choose $k$ so that the total probability is one. Then integrate the density over the regions $\{Y > 4\}$ and weight by $x$ for the expectation.

## Solution

**The constant $k$.** The density must integrate to 1 over the triangle $0 \le y \le x \le 12$:

$$\int_0^{12}\int_0^x ky\,dy\,dx = k\int_0^{12}\frac{x^2}{2}\,dx = k\cdot\frac{12^3}{6} = 288k.$$

So $288k = 1$ and $k = \frac{1}{288}$.

**(b)** The event $Y > 4$ is the part of the triangle with $4 \le y \le 12$ and $y \le x \le 12$:

$$P(Y > 4) = \frac{1}{288}\int_4^{12}\int_y^{12} y\,dx\,dy = \frac{1}{288}\int_4^{12} y(12-y)\,dy = \frac{1}{288}\cdot\frac{640}{3} = \frac{20}{27}.$$

**(c)** 

$$E(X) = \frac{1}{288}\int_0^{12}\int_0^x xy\,dy\,dx = \frac{1}{288}\int_0^{12} x\cdot\frac{x^2}{2}\,dx = \frac{1}{288}\cdot\frac{12^4}{8} = 9.$$

So $k = \frac{1}{288}$, $P(Y > 4) = \frac{20}{27}$, and $E(X) = 9$.
