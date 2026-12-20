---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q171"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q171.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose a random variable $Z$ has CDF
$$F(z) = \begin{cases} 0, & \text{if } z < 0 \\ z^2/9, & \text{if } 0 \le z \le 3 \\ 1, & \text{if } z > 3 \end{cases}$$

Find each of the following:

(a) $P(Z > 1)$

(b) $P(1 < Z < 2)$

(c) the PDF of $Z$

(d) $E(Z)$

## Hint

Use $P(Z > 1) = 1 - F(1)$ and $P(1 < Z < 2) = F(2) - F(1)$. Differentiate $F$ for the PDF, then integrate $z f(z)$ for the mean.

## Solution

(a) 
$$P(Z > 1) = 1 - F(1) = 1 - \frac{1}{9} = \frac{8}{9}.$$

(b) 
$$P(1 < Z < 2) = F(2) - F(1) = \frac{4}{9} - \frac{1}{9} = \frac{1}{3}.$$

(c) For $0 < z < 3$,
$$f(z) = F'(z) = \frac{2z}{9},$$
and $f(z) = 0$ outside $[0, 3]$.

(d) 
$$E(Z) = \int_0^3 z\cdot\frac{2z}{9}\,dz = \frac{2}{9}\left[\frac{z^3}{3}\right]_0^3 = \frac{2}{9}\cdot 9 = 2.$$

$$\boxed{(a)\ \frac{8}{9} \qquad (b)\ \frac{1}{3} \qquad (c)\ f(z) = \frac{2z}{9},\ 0 \le z \le 3 \qquad (d)\ 2}$$
