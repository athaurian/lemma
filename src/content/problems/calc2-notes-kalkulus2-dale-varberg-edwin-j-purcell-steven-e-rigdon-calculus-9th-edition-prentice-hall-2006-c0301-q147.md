---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q147"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q147.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} \frac{3}{4000}x(20 - x), & \text{if } 0 \le x \le 20 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

Build the CDF first by integrating $f$ from 0 to $x$, then use $P(X \ge 2) = 1 - F(2)$. The density is symmetric about 10, which gives the mean.

## Solution

The density satisfies $f(20 - x) = f(x)$, so it is symmetric about 10.

(a) For $0 \le x \le 20$,
$$F(x) = \int_0^x \frac{3}{4000}t(20 - t)\,dt = \frac{3}{4000}\left[10t^2 - \frac{t^3}{3}\right]_0^x = \frac{30x^2 - x^3}{4000}.$$
Then
$$F(2) = \frac{120 - 8}{4000} = \frac{112}{4000} = \frac{7}{250},$$
so
$$P(X \ge 2) = 1 - \frac{7}{250} = \frac{243}{250}.$$

(b) By symmetry about 10,
$$E(X) = \int_0^{20} x \cdot \frac{3}{4000}x(20 - x)\,dx = \frac{3}{4000}\left[\frac{20x^3}{3} - \frac{x^4}{4}\right]_0^{20} = \frac{3}{4000}\cdot\frac{40000}{3} = 10.$$

(c) From the integration above,
$$F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^2(30 - x)}{4000}, & 0 \le x \le 20 \\ 1, & x > 20 \end{cases}$$

$$\boxed{(a)\ \frac{243}{250} \qquad (b)\ 10 \qquad (c)\ F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^2(30-x)}{4000}, & 0 \le x \le 20 \\ 1, & x > 20 \end{cases}}$$
