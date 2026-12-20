---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q145"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q145.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} \frac{1}{40}, & \text{if } -20 \le x \le 20 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

The density is constant and symmetric about 0. The CDF is $F(x) = \int_{-20}^x f(t)\,dt$ on the support.

## Solution

The density is constant on $[-20, 20]$, so $X$ is uniform there and the distribution is symmetric about 0.

(a) 
$$P(X \ge 2) = \int_2^{20} \frac{1}{40}\,dx = \frac{18}{40} = \frac{9}{20}.$$

(b) By symmetry about 0,
$$E(X) = \int_{-20}^{20} x \cdot \frac{1}{40}\,dx = 0.$$

(c) For $-20 \le x \le 20$,
$$F(x) = \int_{-20}^x \frac{1}{40}\,dt = \frac{x + 20}{40},$$
so $F(x) = 0$ for $x < -20$, $F(x) = (x+20)/40$ for $-20 \le x \le 20$, and $F(x) = 1$ for $x > 20$.

$$\boxed{(a)\ \frac{9}{20} \qquad (b)\ 0 \qquad (c)\ F(x) = \begin{cases} 0, & x < -20 \\ \frac{x+20}{40}, & -20 \le x \le 20 \\ 1, & x > 20 \end{cases}}$$
