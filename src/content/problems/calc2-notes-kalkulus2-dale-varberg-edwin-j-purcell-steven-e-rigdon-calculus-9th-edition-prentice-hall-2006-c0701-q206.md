---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q206"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 25
question_label: "13.9 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q206.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose $X$ and $Y$ have joint PDF

$$f(x,y) = \begin{cases} e^{-x-y}, & \text{if } x \ge 0, y \ge 0 \\ 0, & \text{otherwise} \end{cases}$$

Find

(a) the joint PDF of $U = X + Y$ and $V = X$
(b) the marginal PDF of $U$.

## Hint

Here $x = v$ and $y = u-v$ with Jacobian $1$, and the quadrant $x,y \ge 0$ becomes $0 \le v \le u$.

## Solution

**(a)** From $U = X+Y$ and $V = X$ we have $X = V$ and $Y = U - V$. The Jacobian is

$$\left|\frac{\partial(x,y)}{\partial(u,v)}\right| = \left|\begin{vmatrix} 0 & 1 \\ 1 & -1 \end{vmatrix}\right| = 1.$$

The quadrant $x \ge 0$, $y \ge 0$ becomes $0 \le v \le u$ with $u \ge 0$, and $f(x,y) = e^{-x-y}$ becomes $e^{-u}$. Hence

$$g(u,v) = e^{-u}, \qquad 0 \le v \le u, \ u \ge 0,$$

and $g(u,v) = 0$ otherwise.

**(b)** For $u \ge 0$,

$$f_U(u) = \int_0^u e^{-u}\,dv = u e^{-u},$$

so $f_U(u) = u e^{-u}$ for $u \ge 0$ (a gamma density with shape $2$), and $f_U(u) = 0$ for $u < 0$.
