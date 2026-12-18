---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q125"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 40
question_label: "40"
points: null
language: "en"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Use the well-ordering property to show that if $x$ and $y$ are real numbers with $x < y$, then there is a rational number $r$ with $x < r < y$. [Hint: Use the Archimedean property, given in Appendix 1, to find a positive integer $A$ with $A > 1/(y-x)$. Then show that there is a rational number $r$ with denominator $A$ between $x$ and $y$ by looking at the numbers $\lfloor x \rfloor + j/A$, where $j$ is a positive integer.]

## Hint

Take $A > 1/(y-x)$ and let $j$ be the least positive integer with $\lfloor x \rfloor + j/A > x$. Then $j/A < 1/A + (x - \lfloor x\rfloor) \le 1/A + 1$... bound $r - x < 1/A$ to get $r < y$.

## Solution

Let $x < y$ be real numbers. By the Archimedean property there is a positive integer $A$ with $A > 1/(y - x)$, that is, $1/A < y - x$.

Consider the set
$$T = \left\{j \in \mathbb{Z}^+ : \lfloor x \rfloor + \frac{j}{A} > x\right\}.$$
$T$ is nonempty (since $j/A$ grows unboundedly), so by the well-ordering property it has a least element $j_0$. Let $r = \lfloor x \rfloor + j_0/A$, a rational number.

By choice of $j_0$, $r > x$. Also, by minimality, $\lfloor x \rfloor + (j_0 - 1)/A \le x$, so
$$r = \lfloor x \rfloor + \frac{j_0-1}{A} + \frac{1}{A} \le x + \frac{1}{A} < x + (y - x) = y.$$

Hence $x < r < y$, as required.
