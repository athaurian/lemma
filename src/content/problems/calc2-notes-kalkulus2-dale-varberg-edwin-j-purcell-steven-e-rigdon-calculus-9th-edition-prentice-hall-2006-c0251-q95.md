---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q95"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 67
question_label: "4.4 Exercise 67"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

We claim that
$$\int_a^b x^n\,dx + \int_{a^n}^{b^n} \sqrt[n]{y}\,dy = b^{n+1} - a^{n+1}.$$

(a) Use Figure 9 to justify this by a geometric argument.

(b) Prove the result using the Second Fundamental Theorem of Calculus.

(c) Show that $A_n = nB_n$.

## Hint

In Figure 9 the two integrals are the areas $B_n$ (under $y = x^n$) and $A_n$ (between the curve and the $y$-axis). Together they fill the region between the rectangles $[0,b]\times[0,b^n]$ and $[0,a]\times[0,a^n]$.

## Solution

**(a)** In Figure 9, $B_n$ is the area under $y = x^n$ from $x = a$ to $x = b$, so $B_n = \int_a^b x^n\,dx$. The region $A_n$ to the left of the curve, between $y = a^n$ and $y = b^n$, has area $\int_{a^n}^{b^n} y^{1/n}\,dy$ (the curve read as $x = y^{1/n}$). The two regions tile the L-shaped region inside the rectangle $[0,b]\times[0,b^n]$ but outside $[0,a]\times[0,a^n]$, whose area is $b\cdot b^n - a\cdot a^n = b^{n+1} - a^{n+1}$. Hence $A_n + B_n = b^{n+1} - a^{n+1}$.

**(b)** By the Second Fundamental Theorem,
$$\int_a^b x^n\,dx = \frac{b^{n+1} - a^{n+1}}{n+1},$$
and, since $\sqrt[n]{y} = y^{1/n}$,
$$\int_{a^n}^{b^n} y^{1/n}\,dy = \left[\frac{y^{(n+1)/n}}{(n+1)/n}\right]_{a^n}^{b^n} = \frac{n}{n+1}\left(b^{n+1} - a^{n+1}\right).$$
Adding,
$$\frac{b^{n+1} - a^{n+1}}{n+1} + \frac{n}{n+1}\left(b^{n+1} - a^{n+1}\right) = b^{n+1} - a^{n+1}.$$

**(c)** From the two evaluations,
$$A_n = \frac{n}{n+1}\left(b^{n+1} - a^{n+1}\right) = n\cdot\frac{b^{n+1} - a^{n+1}}{n+1} = nB_n. \qquad \blacksquare$$
