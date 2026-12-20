---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q152"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q152.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} \frac{4}{3}x^{-2}, & \text{if } 1 \le x \le 4 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

Integrate $x^{-2}$ with the power rule. The CDF is $F(x) = \int_1^x f(t)\,dt$ on the support.

## Solution

(a) 
$$P(X \ge 2) = \int_2^4 \frac{4}{3}x^{-2}\,dx = \frac{4}{3}\left[-\frac{1}{x}\right]_2^4 = \frac{4}{3}\left(\frac{1}{2} - \frac{1}{4}\right) = \frac{4}{3}\cdot\frac{1}{4} = \frac{1}{3}.$$

(b) 
$$E(X) = \int_1^4 x\cdot\frac{4}{3}x^{-2}\,dx = \frac{4}{3}\int_1^4 \frac{dx}{x} = \frac{4}{3}\ln 4 = \frac{8}{3}\ln 2.$$

(c) For $1 \le x \le 4$,
$$F(x) = \int_1^x \frac{4}{3}t^{-2}\,dt = \frac{4}{3}\left[-\frac{1}{t}\right]_1^x = \frac{4}{3}\left(1 - \frac{1}{x}\right) = \frac{4(x - 1)}{3x}.$$
Thus $F(x) = 0$ for $x < 1$, $F(x) = \frac{4(x-1)}{3x}$ for $1 \le x \le 4$, and $F(x) = 1$ for $x > 4$.

$$\boxed{(a)\ \frac{1}{3} \qquad (b)\ \frac{8}{3}\ln 2 \qquad (c)\ F(x) = \begin{cases} 0, & x < 1 \\ \frac{4(x-1)}{3x}, & 1 \le x \le 4 \\ 1, & x > 4 \end{cases}}$$
