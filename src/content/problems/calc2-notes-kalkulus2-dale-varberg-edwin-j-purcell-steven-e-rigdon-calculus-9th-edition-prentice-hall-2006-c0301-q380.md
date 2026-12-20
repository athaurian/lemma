---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q380"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q380.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = xe^{-x}$

## Hint

Use the product rule for $f'$ and $f''$, then study the signs of each derivative.

## Solution

The domain is $\mathbb{R}$.

First derivative, by the product rule:
$$f'(x) = e^{-x} - xe^{-x} = (1 - x)e^{-x}.$$
Since $e^{-x} > 0$, the sign of $f'$ is the sign of $1 - x$. Thus $f$ is increasing on $(-\infty, 1)$ and decreasing on $(1, \infty)$, and $f$ has a maximum at $x = 1$ with value
$$f(1) = e^{-1} = \frac{1}{e}.$$

Second derivative:
$$f''(x) = -e^{-x} - (1 - x)e^{-x} = (x - 2)e^{-x}.$$
The sign of $f''$ is the sign of $x - 2$, so $f$ is concave downward on $(-\infty, 2)$ and concave upward on $(2, \infty)$. The concavity changes at $x = 2$, giving a point of inflection
$$f(2) = 2e^{-2} = \frac{2}{e^2}.$$

Sketch: the curve comes from $-\infty$ on the left (since $xe^{-x} \to -\infty$ as $x \to -\infty$), rises to the maximum $\left(1, \frac{1}{e}\right)$, then falls toward the x-axis, which is a horizontal asymptote as $x \to \infty$. It is concave down until $x = 2$ and concave up afterward.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{max } f(1) = \frac{1}{e}, \quad \text{inflection } \left(2, \frac{2}{e^2}\right), \quad \text{inc. on } (-\infty,1), \text{ dec. on } (1,\infty), \quad \text{concave down } (-\infty,2), \text{ up } (2,\infty)}$$

