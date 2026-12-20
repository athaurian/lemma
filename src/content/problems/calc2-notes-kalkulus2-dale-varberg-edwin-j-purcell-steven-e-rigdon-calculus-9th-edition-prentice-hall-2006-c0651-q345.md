---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q345"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 345
question_label: "13.2 Exercise 42"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $f$ is increasing on $[a,b]$ and $\displaystyle\int_a^b f(x)\,dx>0$. Prove that
$$\frac{\displaystyle\int_a^b xf(x)\,dx}{\displaystyle\int_a^b f(x)\,dx} > \frac{a+b}{2}$$
and give a physical interpretation of this result. Hint: Let $F(x,y)=[y-x][f(y)-f(x)]$ and use the hint of Problem 41.

## Hint

Show $F\ge 0$ on $R=[a,b]\times[a,b]$, then expand $\iint_R F\,dA$ using the product rule for integrals.

## Solution

Let $R=[a,b]\times[a,b]$ and $F(x,y)=[y-x][f(y)-f(x)]$. Since $f$ is increasing, $y-x$ and $f(y)-f(x)$ always have the same sign, so $F\ge 0$ on $R$ and $\iint_R F\,dA\ge 0$.

Write $I=\int_a^b f(x)\,dx$, $J=\int_a^b xf(x)\,dx$, and $L=b-a$. Expanding $F$,
$$F = yf(y)-yf(x)-xf(y)+xf(x).$$
Integrating over the square (each term factors):
$$\iint_R yf(y)\,dA = LJ,\qquad \iint_R xf(x)\,dA = LJ,$$
$$\iint_R yf(x)\,dA = I\cdot\frac{L(a+b)}{2},\qquad \iint_R xf(y)\,dA = \frac{L(a+b)}{2}\cdot I.$$
Hence
$$0\le \iint_R F\,dA = 2LJ-L(a+b)I = L\left[2J-(a+b)I\right].$$
Since $L>0$ and $I>0$, this gives $2J>(a+b)I$, that is,
$$\frac{\displaystyle\int_a^b xf(x)\,dx}{\displaystyle\int_a^b f(x)\,dx} > \frac{a+b}{2}.$$
The inequality is strict because $F>0$ on a set of positive area when $f$ is strictly increasing.

Physical interpretation: $J/I$ is the $x$-coordinate of the center of mass of a lamina on $[a,b]$ whose density is $f(x)$. If the density increases from $a$ to $b$, the mass is concentrated toward the right end, so the center of mass lies to the right of the midpoint $(a+b)/2$.
