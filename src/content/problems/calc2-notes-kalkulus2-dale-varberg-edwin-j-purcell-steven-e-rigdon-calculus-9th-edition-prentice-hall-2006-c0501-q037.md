---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q037"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 37
question_label: "9.8 Exercise 37"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

37. Prove Theorem B for

(a) the special case of $n = 3$, and

(b) an arbitrary $n$.

## Hint

Follow the structure of the proof of the $n = 4$ case in the text: subtract the Taylor polynomial, build an auxiliary function that vanishes at $t = a$ and at $t = x$, apply Rolle's theorem, and evaluate the derivative.

## Solution

Theorem B (Taylor's Formula with Remainder) says: if $f$ has $n + 1$ derivatives on an open interval $I$ containing $a$, then for each $x$ in $I$

$$f(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \cdots + \frac{f^{(n)}(a)}{n!}(x - a)^n + R_n(x),$$

where

$$R_n(x) = \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n+1}$$

for some $c$ between $a$ and $x$. The case $x = a$ is trivial, so fix $x \neq a$.

(a) Take $n = 3$ and define

$$R_3(x) = f(x) - f(a) - f'(a)(x - a) - \frac{f''(a)}{2!}(x - a)^2 - \frac{f'''(a)}{3!}(x - a)^3.$$

Now define, for $t$ in $I$,

$$g(t) = f(x) - f(t) - f'(t)(x - t) - \frac{f''(t)}{2!}(x - t)^2 - \frac{f'''(t)}{3!}(x - t)^3 - R_3(x)\frac{(x - t)^4}{(x - a)^4}.$$

Clearly $g(x) = 0$, and at $t = a$ everything except the last term cancels against $R_3(x)$, so $g(a) = R_3(x) - R_3(x) = 0$. By Rolle's theorem there is a number $c$ strictly between $a$ and $x$ with $g'(c) = 0$.

Differentiating each term with respect to $t$, the terms telescope:

$$g'(t) = -\frac{f^{(4)}(t)}{3!}(x - t)^3 + 4R_3(x)\frac{(x - t)^3}{(x - a)^4} = (x - t)^3\left[-\frac{f^{(4)}(t)}{6} + \frac{4R_3(x)}{(x - a)^4}\right].$$

At $t = c$ we have $x - c \neq 0$, so

$$-\frac{f^{(4)}(c)}{6} + \frac{4R_3(x)}{(x - a)^4} = 0, \qquad \text{that is} \qquad R_3(x) = \frac{f^{(4)}(c)}{4!}(x - a)^4.$$

This is exactly the remainder formula for $n = 3$.

(b) For an arbitrary $n$ define

$$R_n(x) = f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k$$

and

$$g(t) = f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(t)}{k!}(x - t)^k - R_n(x)\frac{(x - t)^{n+1}}{(x - a)^{n+1}}.$$

As before $g(x) = 0$ and $g(a) = R_n(x) - R_n(x) = 0$, so Rolle's theorem gives $c$ strictly between $a$ and $x$ with $g'(c) = 0$.

For each $k$,

$$\frac{d}{dt}\left[\frac{f^{(k)}(t)}{k!}(x - t)^k\right] = \frac{f^{(k+1)}(t)}{k!}(x - t)^k - \frac{f^{(k)}(t)}{(k-1)!}(x - t)^{k-1},$$

where the second term for $k$ cancels the first term for $k - 1$. Summing from $k = 0$ to $n$ leaves only

$$g'(t) = -\frac{f^{(n+1)}(t)}{n!}(x - t)^n + (n + 1)R_n(x)\frac{(x - t)^n}{(x - a)^{n+1}} = (x - t)^n\left[-\frac{f^{(n+1)}(t)}{n!} + \frac{(n + 1)R_n(x)}{(x - a)^{n+1}}\right].$$

At $t = c$ the factor $(x - c)^n$ is nonzero, hence

$$\frac{(n + 1)R_n(x)}{(x - a)^{n+1}} = \frac{f^{(n+1)}(c)}{n!}, \qquad \text{that is} \qquad R_n(x) = \frac{f^{(n+1)}(c)}{(n + 1)!}(x - a)^{n+1}.$$

This proves Theorem B for every $n$.
