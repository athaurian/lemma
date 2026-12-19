---
id: "dm2-ik22-tutorial-03-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 3 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-03"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 3.pdf (pp. 5-7)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 3.pdf (pp. 5-7)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The paper prints no academic year or term, so both are Unknown."
  - "The source is the official Pembahasan sheet, which prints the problem together with its handwritten worked solution."
---

## Problem

Carilah bentuk eksplisit $a_n = 8a_{n-1} + 10^{n-1}$ dengan menggunakan fungsi pembangkit dengan $a_0 = 1$

## Hint

Write $G(z) = \sum_{n \ge 0} a_n z^n$, multiply the recurrence by $z^n$ and sum from $n = 1$. The left side becomes $G(z) - a_0$ and the forcing term becomes a geometric series.

## Solution

Let $G(z) = \sum_{n \ge 0} a_n z^n$. For $n \ge 1$ the recurrence is $a_n = 8a_{n-1} + 10^{n-1}$. Multiplying by $z^n$ and summing over $n \ge 1$:

$$
\sum_{n \ge 1} a_n z^n = 8\sum_{n \ge 1} a_{n-1} z^n + \sum_{n \ge 1} 10^{n-1} z^n.
$$

The left side is $G(z) - a_0$. On the right side, $\sum_{n \ge 1} a_{n-1} z^n = z G(z)$ and

$$
\sum_{n \ge 1} 10^{n-1} z^n = z + 10z^2 + 10^2 z^3 + \dots = z\left(1 + 10z + 10^2 z^2 + \dots\right) = \frac{z}{1-10z}.
$$

So, with $a_0 = 1$,

$$
G(z) - 1 = 8zG(z) + \frac{z}{1-10z}
\quad\Rightarrow\quad
(1-8z)G(z) = 1 + \frac{z}{1-10z} = \frac{1-9z}{1-10z},
$$

hence

$$
G(z) = \frac{1-9z}{(1-8z)(1-10z)}.
$$

Decompose into partial fractions, $\frac{1-9z}{(1-8z)(1-10z)} = \frac{A}{1-8z} + \frac{B}{1-10z}$. Combining the right side gives

$$
\frac{A+B - (10A+8B)z}{(1-8z)(1-10z)},
$$

so $A + B = 1$ and $10A + 8B = 9$. Solving, $A = B = \frac{1}{2}$. Therefore

$$
G(z) = \frac{1/2}{1-8z} + \frac{1/2}{1-10z} = \frac{1}{2}\left(\frac{1}{1-8z} + \frac{1}{1-10z}\right) = \frac{1}{2}\sum_{n \ge 0} \left(8^n + 10^n\right) z^n,
$$

and the explicit form is

$$
a_n = \frac{1}{2}\left(8^n + 10^n\right).
$$

Check: $a_0 = \frac{1}{2}(1+1) = 1$ and $a_1 = \frac{1}{2}(8+10) = 9 = 8 \cdot 1 + 10^0$, as the recurrence requires.

## Rubric Notes

The source prints no point weights. Official handwritten solution, transcribed (math in KaTeX).

**Setting up the generating function (p. 5).**

$$
a_n = 8a_{n-1} + 10^{n-1}
$$

$$
\begin{aligned}
\sum_{n=1}^{\infty} a_n z^n &= \sum_{n=1}^{\infty} 8a_{n-1} z^n + \sum_{n=1}^{\infty} 10^{n-1} z^n \\
a_1 z^1 + a_2 z^2 + a_3 z^3 + \dots &= (8a_0 z + 8a_1 z^2 + \dots) + (z^1 + 10z^2 + \dots) \\
G(z) - a_0 z^0 &= 8zG(z) + z \times \frac{1}{1-10z} \\
(1-8z)G(z) &= 1 + \frac{z}{1-10z} \\
G(z) &= \frac{1-9z}{(1-8z)(1-10z)}.
\end{aligned}
$$

**Fractional decomposition (p. 6).**

$$
\begin{aligned}
\frac{1-9z}{(1-8z)(1-10z)} &= \frac{A}{1-8z} + \frac{B}{1-10z} \\
&= \frac{A+B - 10Az - 8Bz}{(1-8z)(1-10z)} \\
&= \frac{A+B - (10A+8B)z}{(1-8z)(1-10z)}.
\end{aligned}
$$

$$
\left.
\begin{aligned}
A + B &= 1 \quad (1) \\
10A + 8B &= 9 \quad (2)
\end{aligned}
\right\}
\quad A = \frac{1}{2}, \ B = \frac{1}{2}
$$

**Explicit form (p. 7).**

$$
\begin{aligned}
G(z) &= \frac{1/2}{1-8z} + \frac{1/2}{1-10z} = \frac{1}{2}\left(\frac{1}{1-8z} + \frac{1}{1-10z}\right) \\
a_n &= \frac{1}{2}\left(8^n + 10^n\right).
\end{aligned}
$$

Cross-checked with SymPy: `rsolve` on the recurrence with $a_0 = 1$ returns $\frac{10^n}{2} + \frac{8^n}{2}$, and the partial-fraction identity simplifies to $0$.
