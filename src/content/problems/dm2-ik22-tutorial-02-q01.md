---
id: "dm2-ik22-tutorial-02-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 2 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-02"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 2.pdf (pp. 2-3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Pembahasan Tutorial 2.pdf (pp. 2-3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no academic year or term. Both are Unknown."
---

## Problem

Perhatikan kongruensi linier $50x \equiv 4 \pmod{269}$. Tentukan nilai invers dari $50$ modulo $269$ dan solusi $x$ yang memenuhi kongruensi linier tersebut.

## Hint

Find the inverse of $50$ modulo $269$ with the extended Euclidean algorithm, then multiply both sides of the congruence by that inverse.

## Solution

Run the Euclidean algorithm on $269$ and $50$:

$$
\begin{aligned}
269 &= 50 \cdot 5 + 19 \\
50 &= 19 \cdot 2 + 12 \\
19 &= 12 \cdot 1 + 7 \\
12 &= 7 \cdot 1 + 5 \\
7 &= 5 \cdot 1 + 2 \\
5 &= 2 \cdot 2 + 1 \\
2 &= 1 \cdot 2 + 0
\end{aligned}
$$

The last nonzero remainder is $1$, so $\gcd(50, 269) = 1$ and $50$ has an inverse modulo $269$. Run the algorithm backward to write $1$ as a combination of $50$ and $269$:

$$
\begin{aligned}
1 &= 5 - 2 \cdot 2 \\
&= 5 - (7 - 5 \cdot 1) \cdot 2 \\
&= 3 \cdot 5 - 7 \cdot 2 \\
&= 3 \cdot (12 - 7 \cdot 1) - 7 \cdot 2 \\
&= 3 \cdot 12 - 7 \cdot 5 \\
&= 3 \cdot 12 - (19 - 12 \cdot 1) \cdot 5 \\
&= 8 \cdot 12 - 19 \cdot 5 \\
&= 8 \cdot (50 - 19 \cdot 2) - 19 \cdot 5 \\
&= 8 \cdot 50 - 19 \cdot 21 \\
&= 8 \cdot 50 - (269 - 50 \cdot 5) \cdot 21 \\
&= 113 \cdot 50 - 269 \cdot 21
\end{aligned}
$$

Reducing modulo $269$ gives $113 \cdot 50 \equiv 1 \pmod{269}$, so the inverse of $50$ modulo $269$ is $113$.

Solve the congruence by multiplying both sides by $113$:

$$
\begin{aligned}
50x &\equiv 4 \pmod{269} \\
113 \cdot 50x &\equiv 113 \cdot 4 \pmod{269} \\
x &\equiv 452 \pmod{269}
\end{aligned}
$$

Since $452 = 269 + 183$, this is $x \equiv 183 \pmod{269}$. The full solution set is $x = 183 + 269k$ for $k \in \mathbb{Z}$, that is $\{\ldots, -86, 183, 452, \ldots\}$.

## Rubric Notes

The source prints no point weights. Official solution's key lines, verbatim (math in KaTeX):

**Algoritma Euclidean** (p. 2):

$$
\begin{aligned}
269 &= 50 \cdot 5 + 19 \\
50 &= 19 \cdot 2 + 12 \\
19 &= 12 \cdot 1 + 7 \\
12 &= 7 \cdot 1 + 5 \\
7 &= 5 \cdot 1 + 2 \\
5 &= 2 \cdot 2 + 1 \\
2 &= 1 \cdot 2 + 0
\end{aligned}
$$

GCD 1, Inverse

**Bezout Theorem (backward):**

$$
\begin{aligned}
1 &= 5 - 2 \cdot 2 \\
1 &= 5 - (7 - 5 \cdot 1) \cdot 2 \\
1 &= 3 \cdot 5 - 7 \cdot 2 \\
1 &= 3 \cdot (12 - 7 \cdot 1) - 7 \cdot 2 \\
1 &= 3 \cdot 12 - 7 \cdot 5 \\
1 &= 3 \cdot 12 - (19 - 12 \cdot 1) \cdot 5 \\
1 &= 8 \cdot 12 - 19 \cdot 5 \\
1 &= 8 \cdot (50 - 19 \cdot 2) - 19 \cdot 5 \\
1 &= 8 \cdot 50 - 19 \cdot 21 \\
1 &= 8 \cdot 50 - (269 - 50 \cdot 5) \cdot 21 \\
1 &= 113 \cdot 50 - 269 \cdot 21
\end{aligned}
$$

$\gcd(a, m) = s \cdot a + t \cdot m$

Inversnya $a \equiv 113 \pmod{269}$

**Menyelesaikan kongruensi** (p. 3):

Substitusikan $113$ kedalam $50a \equiv 1 \pmod{269}$:

$50(113) \equiv 1 \pmod{269}$

$$
\begin{aligned}
50x &\equiv 4 \pmod{269} \\
a \cdot 50x &\equiv a \cdot 4 \pmod{269} \\
113 \cdot 50x &\equiv 113 \cdot 4 \pmod{269} \\
1 \cdot x &\equiv 452 \pmod{269} \\
x &\equiv 452 \pmod{269}
\end{aligned}
$$

$x = \{\ldots, -86, 183, 452, \ldots\}$

Cross-checked with SymPy: $50 \cdot 113 \equiv 1 \pmod{269}$ and $50 \cdot 183 \equiv 4 \pmod{269}$, and $-86 \equiv 183 \equiv 452 \pmod{269}$.
