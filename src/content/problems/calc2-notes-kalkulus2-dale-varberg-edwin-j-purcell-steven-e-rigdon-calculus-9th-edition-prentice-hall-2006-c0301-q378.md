---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q378"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q378.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = e^{2x}$

## Hint

Compute $f'$ and $f''$, and remember that $e^{2x}$ is always positive.

## Solution

The function is defined for every real $x$, so the domain is $\mathbb{R}$.

The derivatives are
$$f'(x) = 2e^{2x}, \qquad f''(x) = 4e^{2x}.$$
Since $e^{2x} > 0$, both derivatives are positive everywhere. Hence $f$ is increasing on $(-\infty, \infty)$ and concave upward on $(-\infty, \infty)$.

Neither derivative is ever zero, so there are no extreme values and no points of inflection.

Sketch: the curve passes through $(0,1)$, rises ever more steeply to the right, and approaches the x-axis as a horizontal asymptote to the left, with no turning points and no change in concavity.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{increasing on } \mathbb{R}, \quad \text{concave up on } \mathbb{R}, \quad \text{no extrema, no inflection points}}$$

