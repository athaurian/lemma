---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q223"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q223.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

Let $X$ be a continuous random variable with PDF

$$f(x) = \begin{cases} \dfrac{8 - x^3}{12}, & \text{if } 0 \le x \le 2 \\ 0, & \text{otherwise} \end{cases}$$

(a) Find $P(X \ge 1)$.

(b) Find the probability that $X$ is closer to 0 than it is to 1.

(c) Find $E(X)$.

(d) Find the CDF of $X$.

## Hint

Integrate the PDF for probabilities and expectation, and integrate from 0 to $x$ for the CDF.

## Solution

First note that $\int_0^2 \frac{8 - x^3}{12} dx = \frac{1}{12}\left[8x - \frac{x^4}{4}\right]_0^2 = \frac{1}{12}(16 - 4) = 1$, so $f$ is a density.

(a)

$$P(X \ge 1) = \int_1^2 \frac{8 - x^3}{12}\, dx = \frac{1}{12}\left[8x - \frac{x^4}{4}\right]_1^2 = \frac{1}{12}\left[(16 - 4) - \left(8 - \frac{1}{4}\right)\right] = \frac{1}{12}\cdot\frac{17}{4} = \frac{17}{48}.$$

(b) $X$ is closer to 0 than to 1 exactly when $X < 1/2$, so

$$P\left(X < \frac{1}{2}\right) = \int_0^{1/2} \frac{8 - x^3}{12}\, dx = \frac{1}{12}\left[8x - \frac{x^4}{4}\right]_0^{1/2} = \frac{1}{12}\left(4 - \frac{1}{64}\right) = \frac{255}{768} = \frac{85}{256}.$$

(c)

$$E(X) = \int_0^2 x\cdot\frac{8 - x^3}{12}\, dx = \frac{1}{12}\int_0^2 (8x - x^4)\, dx = \frac{1}{12}\left[4x^2 - \frac{x^5}{5}\right]_0^2 = \frac{1}{12}\left(16 - \frac{32}{5}\right) = \frac{1}{12}\cdot\frac{48}{5} = \frac{4}{5}.$$

(d) For $0 \le x \le 2$,

$$F(x) = \int_0^x \frac{8 - t^3}{12}\, dt = \frac{1}{12}\left(8x - \frac{x^4}{4}\right) = \frac{32x - x^4}{48},$$

with $F(x) = 0$ for $x < 0$ and $F(x) = 1$ for $x > 2$.

$$\boxed{P(X \ge 1) = \frac{17}{48}, \quad P\left(X < \frac{1}{2}\right) = \frac{85}{256}, \quad E(X) = \frac{4}{5}, \quad F(x) = \frac{32x - x^4}{48} \text{ for } 0 \le x \le 2}$$
