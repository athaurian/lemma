---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q224"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q224.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

A random variable $X$ has CDF

$$F(x) = \begin{cases} 0, & \text{if } x < 0 \\ 1 - \dfrac{(6 - x)^2}{36}, & \text{if } 0 \le x \le 6 \\ 1, & \text{if } x > 6 \end{cases}$$

(a) Find $P(X \le 3)$.

(b) Find the PDF $f(x)$.

(c) Find $E(X)$.

## Hint

Differentiate the CDF to get the PDF, and evaluate $F$ or integrate $x f(x)$ for the rest.

## Solution

(a) Since $F$ is given directly,

$$P(X \le 3) = F(3) = 1 - \frac{(6 - 3)^2}{36} = 1 - \frac{1}{4} = \frac{3}{4}.$$

(b) For $0 < x < 6$,

$$f(x) = F'(x) = \frac{d}{dx}\left[1 - \frac{(6 - x)^2}{36}\right] = \frac{2(6 - x)}{36} = \frac{6 - x}{18},$$

and $f(x) = 0$ otherwise. As a check, $\int_0^6 \frac{6 - x}{18} dx = \frac{1}{18}\left[6x - \frac{x^2}{2}\right]_0^6 = \frac{1}{18}(36 - 18) = 1$.

(c)

$$E(X) = \int_0^6 x\cdot\frac{6 - x}{18}\, dx = \frac{1}{18}\int_0^6 (6x - x^2)\, dx = \frac{1}{18}\left[3x^2 - \frac{x^3}{3}\right]_0^6 = \frac{1}{18}(108 - 72) = 2.$$

$$\boxed{P(X \le 3) = \frac{3}{4}, \quad f(x) = \frac{6 - x}{18} \text{ for } 0 \le x \le 6, \quad E(X) = 2}$$
