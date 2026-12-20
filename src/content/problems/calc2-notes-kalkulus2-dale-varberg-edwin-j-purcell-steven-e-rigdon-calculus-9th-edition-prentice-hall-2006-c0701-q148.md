---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q148"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 44
question_label: "13.7 Exercise 44"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q148.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 722)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the random variables $(X,Y,Z)$ have joint PDF

$$f(x,y) = \begin{cases} kxy, & \text{if } 0 \le x \le y,\ 0 \le y \le 4,\ 0 \le z \le 2 \\ 0, & \text{otherwise} \end{cases}$$

Find each of the following:

(a) $k$  (b) $P(X > 2)$  (c) $E(X)$

## Hint

Normalize over the region $0 \le x \le y \le 4$, $0 \le z \le 2$, then integrate over the subregions $\{x > 2\}$ and with weight $x$.

## Solution

**The constant $k$.** The total probability is

$$\int_0^2\int_0^4\int_0^y kxy\,dx\,dy\,dz = 2k\int_0^4 y\cdot\frac{y^2}{2}\,dy = k\int_0^4 y^3\,dy = 64k,$$

so $k = \frac{1}{64}$.

**(b)** Here $2 \le x \le y$ forces $y \ge 2$:

$$P(X > 2) = \frac{1}{64}\int_0^2\int_2^4\int_2^y xy\,dx\,dy\,dz = \frac{2}{64}\int_2^4 y\cdot\frac{y^2-4}{2}\,dy = \frac{1}{64}\int_2^4 (y^3 - 4y)\,dy = \frac{36}{64} = \frac{9}{16}.$$

**(c)** 

$$E(X) = \frac{1}{64}\int_0^2\int_0^4\int_0^y x\cdot xy\,dx\,dy\,dz = \frac{2}{64}\int_0^4 y\cdot\frac{y^3}{3}\,dy = \frac{1}{96}\cdot\frac{4^5}{5} = \frac{32}{15}.$$

So $k = \frac{1}{64}$, $P(X > 2) = \frac{9}{16}$, and $E(X) = \frac{32}{15}$.
