---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q146"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q146.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} \frac{3}{256}x(8 - x), & \text{if } 0 \le x \le 8 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

Build the CDF first by integrating $f$ from 0 to $x$, then use $P(X \ge 2) = 1 - F(2)$. The density is symmetric about 4, which gives the mean.

## Solution

The density satisfies $f(8 - x) = f(x)$, so it is symmetric about 4.

(a) For $0 \le x \le 8$,
$$F(x) = \int_0^x \frac{3}{256}t(8 - t)\,dt = \frac{3}{256}\left[4t^2 - \frac{t^3}{3}\right]_0^x = \frac{12x^2 - x^3}{256}.$$
Then
$$F(2) = \frac{48 - 8}{256} = \frac{40}{256} = \frac{5}{32},$$
so
$$P(X \ge 2) = 1 - F(2) = \frac{27}{32}.$$

(b) By symmetry about 4,
$$E(X) = \int_0^8 x \cdot \frac{3}{256}x(8 - x)\,dx = \frac{3}{256}\left[\frac{8x^3}{3} - \frac{x^4}{4}\right]_0^8 = \frac{3}{256}\cdot\frac{1024}{3} = 4.$$

(c) From the integration above,
$$F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^2(12 - x)}{256}, & 0 \le x \le 8 \\ 1, & x > 8 \end{cases}$$

$$\boxed{(a)\ \frac{27}{32} \qquad (b)\ 4 \qquad (c)\ F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^2(12-x)}{256}, & 0 \le x \le 8 \\ 1, & x > 8 \end{cases}}$$
