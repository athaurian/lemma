---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q383"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q383.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = \ln(2x - 1)$

## Hint

The logarithm needs $2x - 1 > 0$. Compute $f'$ and $f''$ and study their signs on that domain.

## Solution

The argument must be positive: $2x - 1 > 0$, so the domain is $\left(\frac{1}{2}, \infty\right)$.

First derivative:
$$f'(x) = \frac{2}{2x - 1}.$$
On the domain, $2x - 1 > 0$, so $f'(x) > 0$ and $f$ is increasing on $\left(\frac{1}{2}, \infty\right)$.

Second derivative:
$$f''(x) = -\frac{4}{(2x - 1)^2}.$$
This is negative on the whole domain, so $f$ is concave downward on $\left(\frac{1}{2}, \infty\right)$.

There are no critical points and no points where $f''$ changes sign, so there are no extreme values and no points of inflection.

Sketch: the curve has a vertical asymptote $x = \frac{1}{2}$, comes up from $-\infty$ along it, passes through $(1,0)$, and keeps rising slowly while bending downward.

$$\boxed{\text{Domain } \left(\tfrac{1}{2}, \infty\right), \quad \text{increasing on the domain}, \quad \text{concave down on the domain}, \quad \text{no extrema, no inflection points}}$$

