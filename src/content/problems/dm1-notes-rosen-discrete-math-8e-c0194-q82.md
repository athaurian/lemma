---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q82"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 82
question_label: "2.5 #34"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that $(0, 1)$ and $\mathbb{R}$ have the same cardinality by

a) showing that $f(x) = \dfrac{2x - 1}{2x(1 - x)}$ is a bijection from $(0, 1)$ to $\mathbb{R}$.

b) using the Schröder-Bernstein theorem.

## Hint

For (a) show that $f$ is continuous and strictly increasing on $(0,1)$ with limits $-\infty$ and $+\infty$ at the endpoints. For (b) compare with the arctangent.

## Solution

a) On $(0,1)$ the function $f(x) = \dfrac{2x-1}{2x(1-x)}$ is continuous. Its derivative is

$$
f'(x) = \frac{4x^2 - 4x + 2}{4x^2(1-x)^2} = \frac{4\left(x - \frac12\right)^2 + 1}{4x^2(1-x)^2} > 0,
$$

so $f$ is strictly increasing. As $x \to 0^+$, the numerator tends to $-1$ and the denominator to $0^+$, so $f(x) \to -\infty$. As $x \to 1^-$, the numerator tends to $1$ and the denominator to $0^+$, so $f(x) \to +\infty$. By the intermediate value theorem, every $y \in \mathbb{R}$ has a preimage, and strict monotonicity makes it unique. Hence $f$ is a bijection.

b) Injections in both directions: the inclusion $(0,1) \to \mathbb{R}$ is one-to-one, and $g(x) = \frac{1}{\pi}\arctan x + \frac12$ is a one-to-one map from $\mathbb{R}$ into $(0,1)$ (since $\arctan x \in (-\frac{\pi}{2}, \frac{\pi}{2})$). By the Schröder-Bernstein theorem, $|(0,1)| = |\mathbb{R}|$.
