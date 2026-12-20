---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q23"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 23
question_label: "3.7 Exercise 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In installment buying, one would like to figure out the real interest rate (effective rate), but unfortunately this involves solving a complicated equation. If one buys an item worth \$P today and agrees to pay for it with payments of \$R at the end of each month for $k$ months, then
$$P = \frac{R}{i}\left[1 - \frac{1}{(1+i)^k}\right]$$
where $i$ is the interest rate per month. Tom bought a used car for \$2000 and agreed to pay for it with \$100 payments at the end of each of the next 24 months.

(a) Show that $i$ satisfies the equation
$$20i(1+i)^{24} - (1+i)^{24} + 1 = 0.$$

(b) Show that Newton's Method for this equation reduces to
$$i_{n+1} = i_n - \frac{20i_n^2 + 19i_n - 1 + (1+i_n)^{-23}}{500i_n - 4}.$$

(c) Find $i$ accurate to five decimal places starting with $i_1 = 0.012$, and then give the annual rate $r$ as a percent $(r = 1200i)$.

## Hint

Substitute $P = 2000$, $R = 100$, $k = 24$ in part (a); for part (b) apply Newton's Method to $g(i) = (20i-1)(1+i)^{24} + 1$.

## Solution

**(a)** Substituting $P = 2000$, $R = 100$ and $k = 24$:
$$2000 = \frac{100}{i}\left[1 - \frac{1}{(1+i)^{24}}\right] \;\Longrightarrow\; 20i = 1 - (1+i)^{-24}.$$
Multiplying both sides by $(1+i)^{24}$:
$$20i(1+i)^{24} = (1+i)^{24} - 1 \;\Longrightarrow\; 20i(1+i)^{24} - (1+i)^{24} + 1 = 0.$$

**(b)** Let $g(i) = (20i-1)(1+i)^{24} + 1$. Then
$$g'(i) = 20(1+i)^{24} + 24(20i-1)(1+i)^{23} = (1+i)^{23}\bigl[20(1+i) + 24(20i-1)\bigr] = (1+i)^{23}(500i - 4).$$
Newton's formula $i_{n+1} = i_n - g(i_n)/g'(i_n)$ becomes
$$i_{n+1} = i_n - \frac{(20i_n-1)(1+i_n)^{24} + 1}{(1+i_n)^{23}(500i_n-4)} = i_n - \frac{(20i_n-1)(1+i_n) + (1+i_n)^{-23}}{500i_n-4},$$
that is,
$$i_{n+1} = i_n - \frac{20i_n^2 + 19i_n - 1 + (1+i_n)^{-23}}{500i_n - 4}.$$

**(c)** Starting from $i_1 = 0.012$:
$$i_2 = 0.016530,\quad i_3 = 0.015265,\quad i_4 = 0.015132,\quad i_5 = 0.015131,\quad i_6 = 0.015131.$$
Hence $\boxed{i \approx 0.01513}$ (about $1.513\%$ per month). The annual rate is
$$r = 1200i \approx 18.157\%,$$
so $\boxed{r \approx 18.16\%}$.
