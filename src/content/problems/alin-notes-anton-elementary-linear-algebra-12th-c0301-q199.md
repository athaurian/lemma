---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 199
question_label: "5.4 Exercise 11"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

11. Consider a system of differential equations $y' = Ay$, where $A$ is a $2 \times 2$ matrix. For what values of $a_{11}, a_{12}, a_{21}, a_{22}$ do the component solutions $y_1(t), y_2(t)$ tend to zero as $t \to \infty$? In particular, what must be true about the determinant and the trace of $A$ for this to happen?

## Hint

Every solution is a combination of $e^{\lambda t}$ (and $te^{\lambda t}$ when the eigenvalue is repeated), so all solutions decay exactly when both eigenvalues have negative real part.

## Solution

The solutions of $y' = Ay$ are combinations of $e^{\lambda t}$ times eigenvectors, with an extra factor $t$ when an eigenvalue is repeated but not diagonalizable. These terms approach $0$ as $t \to \infty$ exactly when every eigenvalue $\lambda$ of $A$ has negative real part. If an eigenvalue has positive real part, or equals zero, the corresponding solution does not approach $0$.

For a $2 \times 2$ matrix, the eigenvalues satisfy
$$\lambda_1 + \lambda_2 = \operatorname{tr} A = a_{11} + a_{22}, \qquad \lambda_1 \lambda_2 = \det A = a_{11}a_{22} - a_{12}a_{21}.$$

- If the eigenvalues are real, then $\det A > 0$ puts them on the same side of $0$, and $\operatorname{tr} A < 0$ makes both negative.
- If the eigenvalues are complex conjugates $\alpha \pm i\beta$, then $\operatorname{tr} A = 2\alpha < 0$ gives $\alpha < 0$, and $\det A = \alpha^2 + \beta^2 > 0$.

These two conditions are also sufficient: $\det A > 0$ and $\operatorname{tr} A < 0$ force every eigenvalue to have negative real part, since real eigenvalues are both negative, and a complex pair has $\alpha = \operatorname{tr} A / 2 < 0$.

Therefore all component solutions approach zero as $t \to \infty$ precisely when
$$\operatorname{tr} A = a_{11} + a_{22} < 0 \qquad \text{and} \qquad \det A = a_{11}a_{22} - a_{12}a_{21} > 0.$$

The determinant must be positive and the trace must be negative.
