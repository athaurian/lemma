---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q170"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q170.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose a random variable $Y$ has CDF
$$F(y) = \begin{cases} 0, & \text{if } y < 0 \\ 2y/(y + 1), & \text{if } 0 \le y \le 1 \\ 1, & \text{if } y > 1 \end{cases}$$

Find each of the following:

(a) $P(Y < 2)$

(b) $P(0.5 < Y < 0.6)$

(c) the PDF of $Y$

(d) Use the Parabolic Rule with $n = 8$ to approximate $E(Y)$.

## Hint

For (a) and (b) use $P(c < Y < d) = F(d) - F(c)$, noting that $Y$ never exceeds 1. For (c) differentiate $F$ on $(0,1)$, and for (d) apply Simpson's Rule to $E(Y) = \int_0^1 y f(y)\,dy$ with step $h = 1/8$.

## Solution

(a) Since $Y \le 1$ always, $P(Y < 2) = 1$. Equivalently $F(2) = 1$ because $2 > 1$.

(b) $F$ is continuous, so
$$P(0.5 < Y < 0.6) = F(0.6) - F(0.5) = \frac{1.2}{1.6} - \frac{1.0}{1.5} = \frac{3}{4} - \frac{2}{3} = \frac{1}{12}.$$

(c) For $0 < y < 1$,
$$f(y) = F'(y) = \frac{2(y + 1) - 2y}{(y + 1)^2} = \frac{2}{(y + 1)^2},$$
and $f(y) = 0$ outside $[0, 1]$.

(d) With $g(y) = y f(y) = \frac{2y}{(y + 1)^2}$ and $h = 1/8$, the Parabolic Rule gives
$$E(Y) \approx \frac{h}{3}\left[g(0) + g(1) + 4\sum_{i \text{ odd}} g(ih) + 2\sum_{i \text{ even},\, 0 < i < 8} g(ih)\right].$$
The values are $g(0) = 0$, $g(1/8) \approx 0.19753$, $g(1/4) = 0.32$, $g(3/8) \approx 0.39669$, $g(1/2) \approx 0.44444$, $g(5/8) \approx 0.47337$, $g(3/4) \approx 0.48980$, $g(7/8) \approx 0.49778$ and $g(1) = 0.5$. Substituting,
$$E(Y) \approx \frac{1}{24}\left[0.5 + 4(1.56538) + 2(1.25424)\right] \approx 0.386249.$$
For comparison, the exact value is
$$\int_0^1 \frac{2y}{(y+1)^2}\,dy = 2\ln 2 - 1 \approx 0.386294.$$

$$\boxed{(a)\ 1 \qquad (b)\ \frac{1}{12} \qquad (c)\ f(y) = \frac{2}{(y+1)^2},\ 0 \le y \le 1 \qquad (d)\ E(Y) \approx 0.386249}$$
