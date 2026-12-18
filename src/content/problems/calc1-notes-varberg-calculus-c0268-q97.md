---
id: "calc1-notes-varberg-calculus-c0268-q97"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
references:
  - kind: problem
    label: Problem 34
    id: calc1-notes-varberg-calculus-c0268-q100

---

## Problem

Recall that $\lfloor x \rfloor$ denotes the greatest integer less than or equal to $x$. Calculate each of the following integrals. You may use geometric reasoning and the fact that $\int_0^b x^2\,dx = b^3/3$. (The latter is shown in Problem 34.)

(a) $\displaystyle\int_{-3}^{3}\lfloor x \rfloor\,dx$

(b) $\displaystyle\int_{-3}^{3}\lfloor x \rfloor^2\,dx$

(c) $\displaystyle\int_{-3}^{3}\left(x-\lfloor x \rfloor\right)dx$

(d) $\displaystyle\int_{-3}^{3}\left(x-\lfloor x \rfloor\right)^2 dx$

(e) $\displaystyle\int_{-3}^{3}|x|\,dx$

(f) $\displaystyle\int_{-3}^{3} x|x|\,dx$

(g) $\displaystyle\int_{-1}^{2}|x|\lfloor x \rfloor\,dx$

(h) $\displaystyle\int_{-1}^{2} x^2\lfloor x \rfloor\,dx$

## Hint

On each unit interval $[k,k+1)$ the floor is constant, so the integral is a sum of rectangles and simple pieces.

## Solution

(a) On the six unit intervals the floor takes the values $-3,-2,-1,0,1,2$, so the integral is $-3-2-1+0+1+2 = \boxed{-3}$.

(b) Summing the squares $9+4+1+0+1+4$ gives $\boxed{19}$.

(c) On each unit interval $x-\lfloor x \rfloor$ is the fractional part, whose integral over a unit interval is $\frac12$. With six intervals the total is $\boxed{3}$.

(d) The integral of the squared fractional part over one unit interval is $\frac13$, so the total is $6\cdot\frac13 = \boxed{2}$.

(e) The integral is twice the area of the triangle $\int_0^3 x\,dx = \frac92$, that is, $\boxed{9}$.

(f) The integrand is odd, so the integral over $[-3,3]$ is $\boxed{0}$.

(g) On $[-1,0)$ the integrand is $(-x)(-1) = x$, on $[0,1)$ it is $0$, and on $[1,2)$ it is $x$. So the integral is $\int_{-1}^{0}x\,dx + \int_{1}^{2}x\,dx = -\frac12+\frac32 = \boxed{1}$.

(h) On $[-1,0)$ the integrand is $-x^2$, on $[0,1)$ it is $0$, and on $[1,2)$ it is $x^2$. So the integral is $-\frac13+\frac73 = \boxed{2}$.

## Rubric Notes

Official answer key: (a) $-3$. (b) $19$. (c) $3$. (d) $2$. (e) $9$. (f) $0$. (g) $1$. (h) $2$.
