---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q038"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 85
question_label: "7.2 Exercise 85"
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

Generalize the formula given in Problem 84 to one for an $n$-fold iterated integral

$$\int_0^x \int_0^{t_1}\cdots\int_0^{t_{n-1}} f(t_n)\,dt_n\cdots dt_1 = \frac{1}{(n-1)!}\int_0^x f(t_1)(x-t_1)^{n-1}dt_1$$

## Hint

Induct on $n$: write the $n$-fold integral as $\int_0^x I_{n-1}(t_1)dt_1$, apply the induction hypothesis, and exchange the order of integration.

## Solution

Write $I_n(x) = \int_0^x \int_0^{t_1}\cdots\int_0^{t_{n-1}} f(t_n)\,dt_n\cdots dt_1$. We prove $I_n(x) = \frac{1}{(n-1)!}\int_0^x f(t_1)(x-t_1)^{n-1}dt_1$ by induction on $n$.

For $n = 1$: $I_1(x) = \int_0^x f(t_1)dt_1 = \frac{1}{0!}\int_0^x f(t_1)(x-t_1)^0dt_1$.

Assume the formula for $n - 1$. Then

$$I_n(x) = \int_0^x I_{n-1}(t_1)\,dt_1 = \int_0^x \frac{1}{(n-2)!}\left(\int_0^{t_1} f(t_n)(t_1-t_n)^{n-2}dt_n\right)dt_1.$$

The region is $0 \le t_n \le t_1 \le x$. Exchanging the order of integration,

$$I_n(x) = \frac{1}{(n-2)!}\int_0^x f(t_n)\left(\int_{t_n}^x (t_1-t_n)^{n-2}dt_1\right)dt_n = \frac{1}{(n-2)!}\int_0^x f(t_n)\frac{(x-t_n)^{n-1}}{n-1}dt_n.$$

Renaming $t_n$ as $t_1$,

$$\boxed{I_n(x) = \frac{1}{(n-1)!}\int_0^x f(t_1)(x-t_1)^{n-1}dt_1}.$$

