---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q162"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q162.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a CAS (computer algebra system) badge next to the number."
---

## Problem

Holes drilled by a machine have a diameter, measured in millimeters, that is a random variable with PDF $f(x) = kx^6(0.6 - x)^8$, $0 \le x \le 0.6$.

(a) Find the value of $k$ that makes this a valid PDF.

(b) Specifications require that the hole's diameter be between 0.35 and 0.45 mm. Those units not meeting this requirement are scrapped. What is the probability that a unit is scrapped?

(c) Find the expected value of the hole's diameter.

(d) Find the CDF $F(x)$.

(e) Let $Y$ denote the hole's diameter in inches. (1 inch = 25.4 mm.) What is the CDF of $Y$?

## Hint

Use the beta integral $\int_0^{0.6} x^6(0.6 - x)^8\,dx = 0.6^{15}\frac{6!\,8!}{15!}$. For (b), integrate over $[0.35, 0.45]$ and subtract from 1, and for (e) use $Y = X/25.4$ with $P(Y \le y) = P(X \le 25.4y)$.

## Solution

(a) Substituting $x = 0.6u$,
$$\int_0^{0.6} x^6(0.6 - x)^8\,dx = 0.6^{15}\int_0^1 u^6(1 - u)^8\,du = 0.6^{15}\,\frac{6!\,8!}{15!}.$$
Hence
$$k = \frac{15!}{6!\,8!\,0.6^{15}} = 45045\left(\frac{5}{3}\right)^{15} = \frac{152740478515625}{1594323} \approx 9.5803 \times 10^7.$$

(b) A unit is scrapped when $X < 0.35$ or $X > 0.45$:
$$P(\text{scrapped}) = 1 - P(0.35 \le X \le 0.45) = 1 - \int_{0.35}^{0.45} kx^6(0.6 - x)^8\,dx \approx 0.8842.$$

(c) Using the same substitution, with $\int_0^{0.6} x^7(0.6 - x)^8\,dx = 0.6^{16}\frac{7!\,8!}{16!}$,
$$E(X) = k\int_0^{0.6} x^7(0.6 - x)^8\,dx = 0.6\cdot\frac{7!\,8!\,15!}{16!\,6!\,8!} = 0.6\cdot\frac{7}{16} = 0.2625 = \frac{21}{80}.$$

(d) For $0 \le x \le 0.6$,
$$F(x) = k\int_0^x t^6(0.6 - t)^8\,dt = k\sum_{j=0}^{8}\binom{8}{j}(0.6)^{8-j}(-1)^j\frac{x^{j+7}}{j+7},$$
expanding $(0.6 - t)^8$ by the binomial theorem. Also $F(x) = 0$ for $x < 0$ and $F(x) = 1$ for $x > 0.6$.

(e) With $Y = X/25.4$, for $0 \le y \le 0.6/25.4 = 3/127$,
$$G(y) = P(Y \le y) = P(X \le 25.4y) = F(25.4y),$$
with $G(y) = 0$ for $y < 0$ and $G(y) = 1$ for $y > 3/127$.

$$\boxed{(a)\ k = 45045\left(\frac{5}{3}\right)^{15} \approx 9.5803\times10^7 \qquad (b)\ \approx 0.8842 \qquad (c)\ \frac{21}{80} = 0.2625 \qquad (d)\ F(x) = k\sum_{j=0}^{8}\binom{8}{j}(0.6)^{8-j}(-1)^j\frac{x^{j+7}}{j+7} \qquad (e)\ G(y) = F(25.4y)}$$
