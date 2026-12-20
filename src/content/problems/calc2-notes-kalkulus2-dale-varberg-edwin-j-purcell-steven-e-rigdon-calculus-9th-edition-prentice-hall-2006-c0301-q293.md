---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q293"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q293.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 340)"
rubric_files: []
has_diagram: false
---
## Problem

Calculate
$$\lim_{n \to \infty}\left[\frac{1}{n + 1} + \frac{1}{n + 2} + \cdots + \frac{1}{2n}\right]$$
by writing the expression in brackets as
$$\left[\frac{1}{1 + 1/n} + \frac{1}{1 + 2/n} + \cdots + \frac{1}{1 + n/n}\right]\frac{1}{n}$$
and recognizing the latter as a Riemann sum.

## Hint

The bracket is $\frac{1}{n}\sum_{k=1}^{n} f\left(1 + \frac{k}{n}\right)$ with $f(x) = \frac{1}{x}$ on $[1, 2]$.

## Solution

Factor $\frac{1}{n}$ out of each term:
$$\frac{1}{n + k} = \frac{1}{n}\cdot\frac{1}{1 + k/n},$$
so the expression in brackets equals
$$\frac{1}{n}\sum_{k=1}^{n} \frac{1}{1 + k/n}.$$

This is the right-endpoint Riemann sum for $f(x) = \frac{1}{x}$ on $[1, 2]$ with $\Delta x = \frac{1}{n}$ and sample points $x_k = 1 + \frac{k}{n}$. Since $f$ is continuous on $[1, 2]$,
$$\lim_{n \to \infty}\sum_{k=1}^{n} \frac{1}{1 + k/n}\cdot\frac{1}{n} = \int_1^2 \frac{dx}{x} = \ln 2.$$

$$\boxed{\ln 2}$$
