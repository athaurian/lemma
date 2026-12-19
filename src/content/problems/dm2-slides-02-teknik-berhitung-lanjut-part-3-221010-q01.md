---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 1
question_label: "Contoh"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 6-14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (Contoh) spanning pages 6-14. The deck prints no academic year, term, or point weights."
  - "The slide writes the answer as x_n = -5 \\cdot 1^n + 6 \\cdot 2^n, which is the same closed form."
---
## Problem

$x_n = 2x_{n-1} + 5$, $n \ge 1$, $x_0 = 1$

## Hint

Use the ordinary generating function $G(z) = \sum_{n \ge 0} x_n z^n$: multiply the recurrence by $z^n$, sum over $n \ge 1$, solve for $G(z)$, then split it into partial fractions and read off the coefficients.

## Solution

Let $G(z) = \sum_{n \ge 0} x_n z^n$.

**Step 1.** Multiply both sides of $x_n = 2x_{n-1} + 5$ by $z^n$:

$$x_n z^n = 2x_{n-1} z^n + 5 z^n.$$

**Step 2.** Sum over $n \ge 1$:

$$\sum_{n \ge 1} x_n z^n = 2 \sum_{n \ge 1} x_{n-1} z^n + 5 \sum_{n \ge 1} z^n.$$

**Step 3.** Rewrite every sum through $G(z)$:

$$\sum_{n \ge 1} x_n z^n = G(z) - x_0 = G(z) - 1, \qquad \sum_{n \ge 1} x_{n-1} z^n = z G(z), \qquad \sum_{n \ge 1} z^n = \frac{z}{1-z}.$$

Hence

$$G(z) - 1 = 2z G(z) + \frac{5z}{1-z},$$

so

$$(1-2z)G(z) = 1 + \frac{5z}{1-z} = \frac{1+4z}{1-z}, \qquad G(z) = \frac{1+4z}{(1-z)(1-2z)}.$$

**Step 4.** Partial fraction decomposition. Write

$$\frac{1+4z}{(1-z)(1-2z)} = \frac{A_1}{1-z} + \frac{A_2}{1-2z},$$

so

$$A_1(1-2z) + A_2(1-z) = 1+4z.$$

Comparing coefficients, $A_1 + A_2 = 1$ and $-2A_1 - A_2 = 4$, which gives $A_1 = -5$ and $A_2 = 6$. Therefore

$$G(z) = \frac{-5}{1-z} + \frac{6}{1-2z} = \sum_{n \ge 0} \left(-5 + 6 \cdot 2^n\right) z^n,$$

and the coefficient of $z^n$ is

$$x_n = -5 + 6 \cdot 2^n.$$

Check: $x_0 = -5 + 6 = 1$, and $2x_{n-1} + 5 = 2(-5 + 6 \cdot 2^{n-1}) + 5 = -5 + 6 \cdot 2^n = x_n$.
