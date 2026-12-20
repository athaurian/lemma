---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q029"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 76
question_label: "7.2 Exercise 76"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let

$$G_n = \sqrt[n]{(n+1)(n+2)\cdots(n+n)}.$$

Show that $\lim_{n\to\infty}(G_n/n) = 4/e$. *Hint:* Consider $\ln(G_n/n)$, recognize it as a Riemann sum, and use Example 2.

## Hint

Factor $n$ out of each of the $n$ factors, then take logarithms to turn the product into a sum of the form $\frac{1}{n}\sum_{k=1}^{n}\ln\left(1+\frac{k}{n}\right)$.

## Solution

Since $(n+1)(n+2)\cdots(n+n) = n^n\left(1+\frac{1}{n}\right)\left(1+\frac{2}{n}\right)\cdots\left(1+\frac{n}{n}\right)$,

$$\frac{G_n}{n} = \left[\prod_{k=1}^{n}\left(1+\frac{k}{n}\right)\right]^{1/n}.$$

Taking logarithms,

$$\ln\frac{G_n}{n} = \frac{1}{n}\sum_{k=1}^{n}\ln\left(1+\frac{k}{n}\right),$$

which is a right Riemann sum on $[0,1]$ for $\ln(1+x)$. Hence

$$\lim_{n\to\infty}\ln\frac{G_n}{n} = \int_0^1 \ln(1+x)\,dx = \left[(1+x)\ln(1+x) - (1+x)\right]_0^1 = (2\ln 2 - 2) - (0 - 1) = 2\ln 2 - 1 = \ln\frac{4}{e}.$$

Because the exponential function is continuous,

$$\boxed{\lim_{n\to\infty}\frac{G_n}{n} = \frac{4}{e}}.$$

