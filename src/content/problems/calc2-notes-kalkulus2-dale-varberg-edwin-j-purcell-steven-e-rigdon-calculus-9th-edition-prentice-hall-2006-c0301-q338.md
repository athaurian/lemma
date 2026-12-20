---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q338"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q338.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 31 and 32, restrict the domain of $f$ so that $f$ has an inverse, yet keeping its range as large as possible. Then find $f^{-1}(x)$. Suggestion: First graph $f$.

$f(x) = x^2 - 3x + 1$

## Hint

The graph is a parabola, so restrict $x$ to one side of the vertex, where the range is still $[f(\text{vertex}), \infty)$.

## Solution

The graph of $f$ is a parabola opening upward. Its vertex is at
$$x = \frac{3}{2}, \qquad f\left(\frac{3}{2}\right) = \frac{9}{4} - \frac{9}{2} + 1 = -\frac{5}{4}.$$
The range is $\left[-\frac{5}{4}, \infty\right)$ on either side of the vertex. Restricting to $x \ge \frac{3}{2}$ keeps the whole range and makes $f$ one-to-one (the branch $x \le \frac{3}{2}$ works equally well).

Solve $y = x^2 - 3x + 1$, that is $x^2 - 3x + (1 - y) = 0$:
$$x = \frac{3 \pm \sqrt{9 - 4(1 - y)}}{2} = \frac{3 \pm \sqrt{5 + 4y}}{2}.$$
On the branch $x \ge \frac{3}{2}$ take the plus sign:
$$f^{-1}(x) = \frac{3 + \sqrt{5 + 4x}}{2}, \qquad x \ge -\frac{5}{4}.$$
(The branch $x \le \frac{3}{2}$ gives $\frac{3 - \sqrt{5 + 4x}}{2}$.)

$$\boxed{f^{-1}(x) = \frac{3 + \sqrt{5 + 4x}}{2}, \quad x \ge -\frac{5}{4} \text{ (for } x \ge \tfrac{3}{2} \text{ in the domain of } f)}$$
