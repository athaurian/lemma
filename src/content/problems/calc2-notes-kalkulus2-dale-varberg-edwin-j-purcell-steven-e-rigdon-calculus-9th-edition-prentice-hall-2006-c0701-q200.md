---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q200"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 19
question_label: "13.9 Exercise 19"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q200.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, use a transformation to evaluate the given double integral over the region $R$ which is the triangle with vertices $(1,0)$, $(4,0)$, and $(4,3)$.

$$\iint_R \sin(\pi(2x-y))\cos(\pi(y-2x))\,dA$$

## Hint

Since $\cos$ is even, $\cos(\pi(y-2x)) = \cos(\pi(2x-y))$, so the integrand is $\sin(\pi w)\cos(\pi w)$ with $w = 2x-y$. Take $u = 2x-y$ and $v = x$.

## Solution

Because $y - 2x = -(2x-y)$ and $\cos$ is even, the integrand is

$$\sin(\pi(2x-y))\cos(\pi(2x-y)) = \frac{1}{2}\sin(2\pi(2x-y)).$$

Take $u = 2x - y$ and $v = x$. Then $x = v$, $y = 2v - u$, and $J = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 0 & 1 \\ -1 & 2 \end{vmatrix} = 1$. The vertices $(1,0)$, $(4,0)$, $(4,3)$ become $(2,1)$, $(8,4)$, $(5,4)$, so the region is $1 \le v \le 4$, $v+1 \le u \le 2v$. Hence

$$\iint_R \frac{1}{2}\sin(2\pi u)\,dA = \frac{1}{2}\int_1^4\int_{v+1}^{2v}\sin(2\pi u)\,du\,dv.$$

The inner integral is $\frac{1}{2\pi}\left[\cos(2\pi(v+1)) - \cos(4\pi v)\right] = \frac{1}{2\pi}\left[\cos(2\pi v) - 1\right]$, and integrating this over one more period gives

$$\frac{1}{4\pi}\int_1^4 (\cos(2\pi v) - 1)\,dv = \frac{1}{4\pi}\left[\frac{\sin(2\pi v)}{2\pi} - v\right]_1^4 = \boxed{0}.$$
