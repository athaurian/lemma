---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q035"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 82
question_label: "7.2 Exercise 82"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 402)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The *Beta function*, which is important in many branches of mathematics, is defined as

$$B(\alpha,\beta) = \int_0^1 x^{\alpha-1}(1-x)^{\beta-1}\,dx,$$

with the condition that $\alpha \ge 1$ and $\beta \ge 1$.

(a) Show by a change of variables that

$$B(\alpha,\beta) = \int_0^1 x^{\beta-1}(1-x)^{\alpha-1}\,dx = B(\beta,\alpha)$$

(b) Integrate by parts to show that

$$B(\alpha,\beta) = \frac{\alpha-1}{\beta}B(\alpha-1,\beta+1) = \frac{\beta-1}{\alpha}B(\alpha+1,\beta-1)$$

(c) Assume now that $\alpha = n$ and $\beta = m$, and that $n$ and $m$ are positive integers. By using the result in part (b) repeatedly, show that

$$B(n,m) = \frac{(n-1)!\,(m-1)!}{(n+m-1)!}.$$

This result is valid even in the case where $n$ and $m$ are not integers, provided that we can give meaning to $(n-1)!$, $(m-1)!$, and $(n+m-1)!$.

## Hint

In (a) substitute $x = 1 - u$. In (b) integrate by parts with $u = x^{\alpha-1}$ and $dv = (1-x)^{\beta-1}dx$. In (c) iterate (b) until the first argument reaches $1$.

## Solution

(a) Substitute $x = 1 - u$, $dx = -du$. As $x$ runs from $0$ to $1$, $u$ runs from $1$ to $0$, so

$$B(\alpha,\beta) = \int_1^0 (1-u)^{\alpha-1}u^{\beta-1}(-du) = \int_0^1 u^{\beta-1}(1-u)^{\alpha-1}du = B(\beta,\alpha).$$

(b) Integrate by parts with $u = x^{\alpha-1}$ and $dv = (1-x)^{\beta-1}dx$, so $du = (\alpha-1)x^{\alpha-2}dx$ and $v = -\frac{(1-x)^{\beta}}{\beta}$:

$$B(\alpha,\beta) = \left[-\frac{x^{\alpha-1}(1-x)^{\beta}}{\beta}\right]_0^1 + \frac{\alpha-1}{\beta}\int_0^1 x^{\alpha-2}(1-x)^{\beta}dx.$$

For $\alpha > 1$ and $\beta > 0$ the boundary term is zero at both endpoints, and the remaining integral is $B(\alpha-1,\beta+1)$:

$$B(\alpha,\beta) = \frac{\alpha-1}{\beta}B(\alpha-1,\beta+1).$$

Applying (a) to this identity,

$$B(\alpha,\beta) = B(\beta,\alpha) = \frac{\beta-1}{\alpha}B(\beta-1,\alpha+1) = \frac{\beta-1}{\alpha}B(\alpha+1,\beta-1).$$

(c) Iterating $B(n,m) = \frac{n-1}{m}B(n-1,m+1)$ gives

$$B(n,m) = \frac{n-1}{m}\cdot\frac{n-2}{m+1}\cdots\frac{1}{m+n-2}\,B(1,m+n-1).$$

Since $B(1,m+n-1) = \int_0^1 (1-x)^{m+n-2}dx = \frac{1}{m+n-1}$,

$$B(n,m) = \frac{(n-1)!}{m(m+1)\cdots(m+n-1)} = \frac{(n-1)!\,(m-1)!}{(n+m-1)!},$$

because $m(m+1)\cdots(m+n-1) = \frac{(m+n-1)!}{(m-1)!}$.

$$\boxed{B(\alpha,\beta) = B(\beta,\alpha), \quad B(\alpha,\beta) = \frac{\alpha-1}{\beta}B(\alpha-1,\beta+1) = \frac{\beta-1}{\alpha}B(\alpha+1,\beta-1), \quad B(n,m) = \frac{(n-1)!\,(m-1)!}{(n+m-1)!}}$$

