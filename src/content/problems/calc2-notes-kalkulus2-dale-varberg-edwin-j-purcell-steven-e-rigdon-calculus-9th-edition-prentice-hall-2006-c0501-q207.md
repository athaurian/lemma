---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q207"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 61
question_label: "Sample Test 61"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q207.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 516)"
rubric_files: []
has_diagram: false
---

## Problem

Refer to Problem 60. Use the Taylor polynomial of order 5 based at 1 to approximate
$$\int_{0.8}^{1.2} \ln x \, dx$$
and give a good bound for the error that is made.

## Hint

Integrate $P_5(x)$ term by term over $[0.8, 1.2]$, then bound $\int |R_5(x)|dx$ using the remainder estimate from Problem 60.

## Solution

With $u = x - 1$, the Taylor polynomial of order 5 is
$$P_5(u) = u - \frac{u^2}{2} + \frac{u^3}{3} - \frac{u^4}{4} + \frac{u^5}{5},$$
and $u$ runs from $-0.2$ to $0.2$. Integrating term by term,
$$\int_{0.8}^{1.2} \ln x\,dx \approx \int_{-0.2}^{0.2}\left(u - \frac{u^2}{2} + \frac{u^3}{3} - \frac{u^4}{4} + \frac{u^5}{5}\right)du.$$
The odd terms integrate to zero over the symmetric interval, and the even terms give
$$-\frac{1}{2}\cdot\frac{2(0.2)^3}{3} - \frac{1}{4}\cdot\frac{2(0.2)^5}{5} = -\frac{(0.2)^3}{3} - \frac{(0.2)^5}{10} = -\frac{0.008}{3} - 0.000032 \approx -0.00269867.$$

For the error, from Problem 60, $|R_5(x)| = \frac{|x-1|^6}{6\xi^6}$ with $\xi$ between $x$ and $1$. For $x \ge 1$, $|R_5(x)| \le \frac{(x-1)^6}{6}$. For $x < 1$, $\xi \ge 0.8$, so $|R_5(x)| \le \frac{(1-x)^6}{6(0.8)^6}$. Therefore
$$\left|\int_{0.8}^{1.2} R_5(x)\,dx\right| \le 2\int_0^{0.2}\frac{u^6}{6(0.8)^6}du = \frac{2(0.2)^7}{7\cdot 6(0.8)^6} \approx 2.33 \times 10^{-6}.$$
The actual error is about $6.2 \times 10^{-7}$, since $\int_{0.8}^{1.2}\ln x\,dx = \left[x\ln x - x\right]_{0.8}^{1.2} \approx -0.0026993$.
