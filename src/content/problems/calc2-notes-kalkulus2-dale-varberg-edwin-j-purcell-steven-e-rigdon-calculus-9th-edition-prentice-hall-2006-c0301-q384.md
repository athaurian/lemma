---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q384"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q384.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = \ln(1 + e^x)$

## Hint

$1 + e^x > 0$ always. Compute $f'$ and $f''$ with the chain rule and study their signs.

## Solution

Since $1 + e^x > 0$ for every real $x$, the domain is $\mathbb{R}$.

First derivative:
$$f'(x) = \frac{e^x}{1 + e^x}.$$
This is positive for every $x$, so $f$ is increasing on $(-\infty, \infty)$.

Second derivative, by the quotient rule:
$$f''(x) = \frac{e^x(1 + e^x) - e^x \cdot e^x}{(1 + e^x)^2} = \frac{e^x}{(1 + e^x)^2}.$$
This is positive for every $x$, so $f$ is concave upward on $(-\infty, \infty)$.

Neither derivative is ever zero, so there are no extreme values and no points of inflection.

Sketch: the curve approaches $y = 0$ as a horizontal asymptote on the left, passes through $(0, \ln 2)$, and grows like $x$ on the right, always rising and bending upward.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{increasing on } \mathbb{R}, \quad \text{concave up on } \mathbb{R}, \quad \text{no extrema, no inflection points}}$$

