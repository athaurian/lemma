---
id: "dm2-ik22-tutorial-03-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 3 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-03"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 3.pdf (p. 4)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 3.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The paper prints no academic year or term, so both are Unknown."
  - "The source is the official Pembahasan sheet, which prints the problem together with its handwritten worked solution."
---

## Problem

Tentukan fungsi pembangkit dalam bentuk tertutup dari barisan $<3, 6, 13, 28, 59, 122, \dots>$

## Hint

Guess the $n$-th term as the difference of a geometric part and a linear part, then sum each piece with the standard series $\sum 2^n x^n$ and $\sum (n+1) x^n$.

## Solution

The terms fit $a_n = 2^{n+2} - (n+1)$, since

$$
3 = 2^2 - 1, \quad 6 = 2^3 - 2, \quad 13 = 2^4 - 3, \quad 28 = 2^5 - 4, \quad 59 = 2^6 - 5, \quad 122 = 2^7 - 6.
$$

Summing term by term,

$$
G(x) = \sum_{n \ge 0} a_n x^n = \sum_{n \ge 0} \left(2^{n+2} - (n+1)\right) x^n = 4\sum_{n \ge 0} 2^n x^n - \sum_{n \ge 0} (n+1) x^n.
$$

Using $\sum_{n \ge 0} 2^n x^n = \frac{1}{1-2x}$ and $\sum_{n \ge 0} (n+1) x^n = \frac{1}{(1-x)^2}$,

$$
G(x) = \frac{4}{1-2x} - \frac{1}{(1-x)^2}.
$$

Combining over the common denominator $(1-2x)(1-x)^2$:

$$
G(x) = \frac{4(1-x)^2 - (1-2x)}{(1-2x)(1-x)^2} = \frac{4 - 8x + 4x^2 - 1 + 2x}{1 - 4x + 5x^2 - 2x^3} = \frac{4x^2 - 6x + 3}{-2x^3 + 5x^2 - 4x + 1}.
$$

Expanding the last expression in powers of $x$ returns $3 + 6x + 13x^2 + 28x^3 + 59x^4 + 122x^5 + \dots$, which confirms the answer.

## Rubric Notes

The source prints no point weights. Official handwritten solution, transcribed (math in KaTeX).

**Standard forms written on the sheet.**

$$
\frac{1}{1-z} = \sum_{n=0}^{\infty} z^n = 1 + z + z^2 + z^3 + \dots
\qquad
\frac{1}{1-az} = \sum_{n=0}^{\infty} a^n z^n = 1 + az + a^2 z^2 + a^3 z^3 + \dots
$$

$$
\frac{1}{(1-z)^2} = \sum_{n=0}^{\infty} (n+1) z^n = 1 + 2z + 3z^2 + 4z^3 + \dots
$$

**Closed form.**

$$
\begin{aligned}
3, 6, 13, 28, 59, 122 \\
G(x) &= (2^2 - 1) + (2^3 - 2) + (2^4 - 3) + (2^5 - 4) + \dots \\
&= \sum_{n=0}^{\infty} 2^{n+2} - (n+1)x^n \\
&= \sum_{n=0}^{\infty} 2^{n+2} x^n - \sum_{n=0}^{\infty} (n+1) x^n \\
&= 4\sum_{n=0}^{\infty} 2^n x^n - \sum_{n=0}^{\infty} (n+1) x^n \\
&= \frac{4}{1-2x} - \frac{1}{(1-x)^2}.
\end{aligned}
$$

**Combining into one fraction.**

$$
\begin{aligned}
G(x) &= \frac{4(1-x)^2 - (1-2x)}{(1-2x)(1-x)^2} \\
&= \frac{4(1-2x+x^2) - (1-2x)}{(1-2x)(1-2x+x^2)} \\
&= \frac{4 - 8x + 4x^2 - 1 + 2x}{1 - 2x + x^2 - 2x + 4x^2 - 2x^3} \\
G(x) &= \frac{4x^2 - 6x + 3}{-2x^3 + 5x^2 - 4x + 1}.
\end{aligned}
$$

Cross-checked with SymPy: `series(4/(1-2*x) - 1/(1-x)**2, x, 0, 6)` gives $3 + 6x + 13x^2 + 28x^3 + 59x^4 + 122x^5 + O(x^6)$, and the difference between the closed form and the combined fraction simplifies to $0$.
