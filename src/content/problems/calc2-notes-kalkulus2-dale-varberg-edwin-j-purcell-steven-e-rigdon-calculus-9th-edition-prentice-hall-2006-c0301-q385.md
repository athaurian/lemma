---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q385"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q385.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-36, first find the domain of the given function $f$ and then find where it is increasing and decreasing, and also where it is concave upward and downward. Identify all extreme values and points of inflection. Then sketch the graph of $y = f(x)$.

$f(x) = e^{1-x^2}$

## Hint

Use the chain rule for both derivatives. The exponent $1 - x^2$ controls the signs.

## Solution

The domain is $\mathbb{R}$.

First derivative:
$$f'(x) = -2xe^{1-x^2}.$$
Since $e^{1-x^2} > 0$, the sign of $f'$ is the sign of $-2x$. Thus $f$ is increasing on $(-\infty, 0)$ and decreasing on $(0, \infty)$, with a maximum
$$f(0) = e.$$

Second derivative, by the product rule:
$$f''(x) = -2e^{1-x^2} + 4x^2e^{1-x^2} = (4x^2 - 2)e^{1-x^2} = 2(2x^2 - 1)e^{1-x^2}.$$
The sign of $f''$ is the sign of $2x^2 - 1$. Hence $f$ is concave upward on $\left(-\infty, -\frac{1}{\sqrt{2}}\right)$ and on $\left(\frac{1}{\sqrt{2}}, \infty\right)$, and concave downward on $\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$. The concavity changes at $x = \pm\frac{1}{\sqrt{2}}$, giving points of inflection
$$\left(\pm\frac{1}{\sqrt{2}}, \sqrt{e}\right).$$

Sketch: a bell-shaped even curve with peak $(0,e)$, symmetric about the y-axis, approaching the x-axis as a horizontal asymptote on both sides.

$$\boxed{\text{Domain } \mathbb{R}, \quad \text{max } f(0) = e, \quad \text{inflections } \left(\pm\tfrac{1}{\sqrt{2}}, \sqrt{e}\right), \quad \text{inc. } (-\infty,0), \text{ dec. } (0,\infty), \quad \text{concave up } |x| > \tfrac{1}{\sqrt{2}}, \text{ down } |x| < \tfrac{1}{\sqrt{2}}}$$

