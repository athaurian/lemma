---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q163"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q163.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a CAS (computer algebra system) badge next to the number."
---

## Problem

A company monitors the total impurities in incoming batches of chemicals. The PDF for total impurity $X$ in a batch, measured in parts per million (PPM), has PDF $f(x) = kx^2(200 - x)^8$, $0 \le x \le 200$.

(a) Find the value of $k$ that makes this a valid PDF.

(b) The company does not accept batches whose total impurity is 100 or above. What is the probability that a batch is not accepted?

(c) Find the expected value of the total impurity in PPM.

(d) Find the CDF $F(x)$.

(e) Let $Y$ denote the total impurity in percent, rather than in PPM. What is the CDF of $Y$?

## Hint

Use the beta integral $\int_0^{200} x^2(200 - x)^8\,dx = 200^{11}\frac{2!\,8!}{11!}$. For (b) integrate from 100 to 200, and for (e) note that one percent is $10^4$ PPM, so $Y = X/10^4$.

## Solution

(a) Substituting $x = 200u$,
$$\int_0^{200} x^2(200 - x)^8\,dx = 200^{11}\int_0^1 u^2(1 - u)^8\,du = 200^{11}\,\frac{2!\,8!}{11!} = \frac{200^{11}}{495}.$$
Hence
$$k = \frac{495}{200^{11}} = \frac{99}{4096000000000000000000000} \approx 2.4170\times10^{-23}.$$

(b) 
$$P(X \ge 100) = \int_{100}^{200} kx^2(200 - x)^8\,dx = \frac{67}{2048} \approx 0.0327.$$

(c) With $\int_0^{200} x^3(200 - x)^8\,dx = 200^{12}\frac{3!\,8!}{12!}$,
$$E(X) = k\int_0^{200} x^3(200 - x)^8\,dx = 200\cdot\frac{3!\,8!\,11!}{12!\,2!\,8!} = 200\cdot\frac{3}{12} = 50.$$

(d) For $0 \le x \le 200$,
$$F(x) = k\int_0^x t^2(200 - t)^8\,dt = k\sum_{j=0}^{8}\binom{8}{j}200^{8-j}(-1)^j\frac{x^{j+3}}{j+3},$$
expanding $(200 - t)^8$ by the binomial theorem. Also $F(x) = 0$ for $x < 0$ and $F(x) = 1$ for $x > 200$.

(e) Since 1 PPM is $10^{-4}$ percent, $Y = X/10^4$. For $0 \le y \le 0.02$,
$$G(y) = P(Y \le y) = P(X \le 10^4y) = F(10^4y),$$
with $G(y) = 0$ for $y < 0$ and $G(y) = 1$ for $y > 0.02$.

$$\boxed{(a)\ k = \frac{495}{200^{11}} \approx 2.4170\times10^{-23} \qquad (b)\ \frac{67}{2048} \approx 0.0327 \qquad (c)\ 50 \qquad (d)\ F(x) = k\sum_{j=0}^{8}\binom{8}{j}200^{8-j}(-1)^j\frac{x^{j+3}}{j+3} \qquad (e)\ G(y) = F(10^4y)}$$
