---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q381"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q381.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = e^x + x$

## Hint

Compute $f'$ and $f''$, and note that $e^x$ is always positive.

## Solution

The domain is $\mathbb{R}$.

The derivatives are
$$f'(x) = e^x + 1, \qquad f''(x) = e^x.$$
Since $e^x > 0$, we have $f'(x) > 1 > 0$ and $f''(x) > 0$ for every $x$. Hence $f$ is increasing on $(-\infty, \infty)$ and concave upward on $(-\infty, \infty)$.

Neither derivative is ever zero, so there are no extreme values and no points of inflection.

Sketch: the curve passes through $(0,1)$ and rises from left to right, steepening like $e^x$ on the right and approaching the line $y = x$ as an asymptote on the left.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{increasing on } \mathbb{R}, \quad \text{concave up on } \mathbb{R}, \quad \text{no extrema, no inflection points}}$$

