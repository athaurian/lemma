---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q337"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q337.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 31 and 32, restrict the domain of $f$ so that $f$ has an inverse, yet keeping its range as large as possible. Then find $f^{-1}(x)$. Suggestion: First graph $f$.

$f(x) = 2x^2 + x - 4$

## Hint

The graph is a parabola, so restrict $x$ to one side of the vertex, where the range is still $[f(\text{vertex}), \infty)$.

## Solution

The graph of $f$ is a parabola opening upward. Its vertex is at
$$x = -\frac{b}{2a} = -\frac{1}{4}, \qquad f\left(-\frac{1}{4}\right) = 2\cdot\frac{1}{16} - \frac{1}{4} - 4 = -\frac{33}{8}.$$
The range is $\left[-\frac{33}{8}, \infty\right)$ on either side of the vertex. Restricting to $x \ge -\frac{1}{4}$ keeps the whole range and makes $f$ one-to-one (the branch $x \le -\frac{1}{4}$ works equally well).

Solve $y = 2x^2 + x - 4$, that is $2x^2 + x - (4 + y) = 0$:
$$x = \frac{-1 \pm \sqrt{1 + 8(4 + y)}}{4} = \frac{-1 \pm \sqrt{8y + 33}}{4}.$$
On the branch $x \ge -\frac{1}{4}$ take the plus sign:
$$f^{-1}(x) = \frac{-1 + \sqrt{8x + 33}}{4}, \qquad x \ge -\frac{33}{8}.$$
(The branch $x \le -\frac{1}{4}$ gives $\frac{-1 - \sqrt{8x + 33}}{4}$.)

$$\boxed{f^{-1}(x) = \frac{-1 + \sqrt{8x + 33}}{4}, \quad x \ge -\frac{33}{8} \text{ (for } x \ge -\tfrac{1}{4} \text{ in the domain of } f)}$$
