---
id: "dm2-ik22-tutorial-02-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 2 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-02"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 2.pdf (p. 6)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 2.pdf (p. 6)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no academic year or term. Both are Unknown."
  - "The source does not number this item. The number reflects its order in the deck."
---

## Problem

Diketahui hasil perkalian dua bilangan $a$ dan $b$ adalah $x^{2}(x^{2} - 5)^{2}(x^{4} - 25)$. Jika gcd dari $a$ dan $b$ adalah $x(x^{2} + 5)$. Hitunglah lcm dari $a$ dan $b$

## Hint

For two positive integers, $ab = \gcd(a,b) \cdot \operatorname{lcm}(a,b)$. Factor $x^{4} - 25$ as a difference of squares before dividing by the gcd.

## Solution

For two positive integers $a$ and $b$, the product equals the gcd times the lcm:

$$ab = \gcd(a,b) \cdot \operatorname{lcm}(a,b)$$

Divide the given product by the given gcd:

$$
\begin{aligned}
\operatorname{lcm}(a,b) &= \frac{ab}{\gcd(a,b)} \\
&= \frac{x^{2}(x^{2}-5)^{2}(x^{4}-25)}{x(x^{2}+5)} \\
&= \frac{x^{2}(x^{2}-5)^{2}(x^{2}-5)(x^{2}+5)}{x(x^{2}+5)} \\
&= x(x^{2}-5)^{3} \\
&= x(x^{6} - 15x^{4} + 75x^{2} - 125) \\
&= x^{7} - 15x^{5} + 75x^{3} - 125x
\end{aligned}
$$

The step from the second to the third line uses $x^{4} - 25 = (x^{2} - 5)(x^{2} + 5)$, after which one factor $x$ and one factor $(x^{2} + 5)$ cancel with the denominator.

## Rubric Notes

The source prints no point weights. Official solution's key lines, verbatim (math in KaTeX):

**Teorema:** Misalkan $a$ dan $b$ adalah bilangan bulat positif maka: $ab = \gcd(a, b) \cdot \operatorname{lcm}(a, b)$

**Jawab:**

$$
\begin{aligned}
ab &= \gcd(a,b) \cdot \operatorname{lcm}(a,b) \\
\operatorname{lcm}(a,b) &= \frac{ab}{\gcd(a,b)} \\
&= \frac{x^{2}(x^{2}-5)^{2}(x^{4}-25)}{x(x^{2}+5)} \\
&= \frac{x^{2}(x^{2}-5)^{2}(x^{2}-5)(x^{2}+5)}{x(x^{2}+5)} \\
&= x(x^{2}-5)^{3} \\
&= x(x^{6} - 15x^{4} + 75x^{2} - 125) \\
&= x^{7} - 15x^{5} + 75x^{3} - 125x
\end{aligned}
$$

The handwritten line before the cancellation carries red strikes through the $x$ and the $(x^{2}+5)$ of the denominator, leaving $x(x^{2}-5)^{3}$.

Cross-checked with SymPy: $\operatorname{expand}(x(x^{2}-5)^{3}) = x^{7} - 15x^{5} + 75x^{3} - 125x$, and $x^{2}(x^{2}-5)^{2}(x^{4}-25) = x(x^{2}+5) \cdot x(x^{2}-5)^{3}$.
