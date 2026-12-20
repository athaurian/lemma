---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q154"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Prove the three properties of the CDF in Theorem A.

## Hint

Start from $F(x) = \int_A^x f(t)\,dt$ and use the Fundamental Theorem of Calculus. The endpoint values follow from $\int_A^A f = 0$ and $\int_A^B f = 1$, and additivity of the integral gives the interval probability.

## Solution

Theorem A reads: let $X$ be a continuous random variable taking on values in the interval $[A, B]$ and having PDF $f(x)$ and CDF $F(x)$. Then (1) $F'(x) = f(x)$, (2) $F(A) = 0$ and $F(B) = 1$, and (3) $P(a \le X \le b) = F(b) - F(a)$.

By definition
$$F(x) = P(X \le x) = \int_A^x f(t)\,dt.$$

1. The integrand $f$ is continuous, so the Fundamental Theorem of Calculus gives
$$\frac{d}{dx}\int_A^x f(t)\,dt = f(x),$$
that is, $F'(x) = f(x)$.

2. At the endpoints,
$$F(A) = \int_A^A f(t)\,dt = 0,$$
and
$$F(B) = \int_A^B f(t)\,dt = 1,$$
because $f$ is a probability density function and the total probability is 1.

3. For $A \le a \le b \le B$, the probability that $X$ lies in $[a, b]$ is the area under the density there:
$$P(a \le X \le b) = \int_a^b f(t)\,dt = \int_A^b f(t)\,dt - \int_A^a f(t)\,dt = F(b) - F(a).$$

All three properties follow from the definition of the CDF as an accumulation function of the PDF.
