---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q205"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 24
question_label: "13.9 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q205.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the random variables $X$ and $Y$ have joint PDF

$$f(x,y) = \begin{cases} \frac{1}{4}, & \text{if } 0 \le x \le 2,\ 0 \le y \le 2 \\ 0, & \text{otherwise} \end{cases}$$

that is, $X$ and $Y$ are uniformly distributed over the square $0 \le x \le 2,\ 0 \le y \le 2$. Find

(a) the joint PDF of $U = X + Y$ and $V = X - Y$, and
(b) the marginal PDF of $U$.

## Hint

Solve for $x$ and $y$ in terms of $u$ and $v$, compute the Jacobian, and carry the bounds of the square into the $uv$-plane.

## Solution

**(a)** From $u = x+y$ and $v = x-y$ we get $x = \frac{u+v}{2}$ and $y = \frac{u-v}{2}$, with Jacobian

$$\left|\frac{\partial(x,y)}{\partial(u,v)}\right| = \left|\begin{vmatrix} \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & -\frac{1}{2} \end{vmatrix}\right| = \frac{1}{2}.$$

The square $0 \le x,y \le 2$ becomes $0 \le u+v \le 4$ and $0 \le u-v \le 4$, a diamond with vertices $(0,0)$, $(2,2)$, $(4,0)$, $(2,-2)$. Since $f = \frac{1}{4}$ on the square,

$$g(u,v) = \frac{1}{4}\cdot\frac{1}{2} = \frac{1}{8}$$

on the diamond, and $g(u,v) = 0$ elsewhere.

**(b)** For a given $u$, the diamond gives:

- if $0 \le u \le 2$, then $-u \le v \le u$, so $f_U(u) = \int_{-u}^{u}\frac{1}{8}\,dv = \frac{u}{4}$.
- if $2 \le u \le 4$, then $u-4 \le v \le 4-u$, so $f_U(u) = \int_{u-4}^{4-u}\frac{1}{8}\,dv = \frac{4-u}{4}$.
- otherwise $f_U(u) = 0$.

So $f_U(u) = \frac{u}{4}$ for $0 \le u \le 2$ and $f_U(u) = \frac{4-u}{4}$ for $2 \le u \le 4$, a triangular density on $[0,4]$ peaking at $u = 2$.
