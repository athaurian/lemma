---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q219"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "T1"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

Consider the matrix
$$A = \begin{bmatrix} 1 & 1 \\ 1 & 1 + \varepsilon \end{bmatrix}$$
in which $\varepsilon > 0$. Since $\det(A) = \varepsilon \neq 0$, it follows from Theorem 2.3.8 that $A$ is invertible. Compute $\det(A)$ for various small nonzero values of $\varepsilon$ until you find a value that produces $\det(A) = 0$, thereby leading you to conclude erroneously that $A$ is not invertible. Discuss the cause of this.

## Hint

Evaluate $\det(A) = (1)(1 + \varepsilon) - 1 \cdot 1$ in double precision, paying attention to how $1 + \varepsilon$ is rounded and to the cancellation in the subtraction.

## Solution

Exactly, $\det(A) = (1 + \varepsilon) - 1 = \varepsilon$, which is positive for every $\varepsilon > 0$.

In double precision (about $16$ significant decimal digits), the number $1 + \varepsilon$ is first rounded to the nearest representable value and the subtraction is then carried out:

- $\varepsilon = 10^{-10}$: the computed determinant is $1.0000000827 \times 10^{-10}$.
- $\varepsilon = 10^{-14}$: the computed determinant is $9.9920072216 \times 10^{-15}$.
- $\varepsilon = 10^{-15}$: the computed determinant is $1.1102230246 \times 10^{-15}$.
- $\varepsilon = 10^{-16}$: the computed determinant is $0$.

The value $\varepsilon = 10^{-16}$ produces $\det(A) = 0$ even though $A$ is invertible.

The cause is roundoff in the subtraction of two nearly equal numbers (catastrophic cancellation). Since $1 + \varepsilon$ is stored with absolute error on the order of $2^{-53} \approx 1.1 \times 10^{-16}$, the computed difference $\operatorname{fl}(1 + \varepsilon) - 1$ can be $0$ or can differ from $\varepsilon$ by a large relative amount. Once $\varepsilon < 2^{-53}$, the sum $1 + \varepsilon$ rounds to exactly $1$, so the computed determinant vanishes. The matrix is extremely ill-conditioned for tiny $\varepsilon$ (its condition number grows like $4/\varepsilon$), so a computed zero is a rounding artifact and not evidence that $A$ is singular.
