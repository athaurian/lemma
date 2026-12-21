---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q33.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

30. Show that
$$A = \begin{bmatrix} \alpha + i\gamma & -\beta + i\delta \\ \beta + i\delta & \alpha - i\gamma \end{bmatrix}$$
is unitary if $\alpha^{2} + \beta^{2} + \lambda^{2} + \delta^{2} = 1$.

## Hint

Show that the columns are orthonormal, remembering that $|x+iy|^2 = x^2+y^2$.

## Solution

The printed condition contains $\lambda^2$, but $\lambda$ does not occur in $A$. Since the entries involve $\gamma$, the intended condition is evidently $\alpha^2+\beta^2+\gamma^2+\delta^2 = 1$, and we verify the statement with that reading.

Let $c_1 = (\alpha+i\gamma,\ \beta+i\delta)$ and $c_2 = (-\beta+i\delta,\ \alpha-i\gamma)$ be the columns. Then
$$\|c_1\|^2 = (\alpha^2+\gamma^2) + (\beta^2+\delta^2) = 1, \qquad \|c_2\|^2 = (\beta^2+\delta^2) + (\alpha^2+\gamma^2) = 1.$$
Also
$$c_1 \cdot c_2 = (\alpha+i\gamma)\overline{(-\beta+i\delta)} + (\beta+i\delta)\overline{(\alpha-i\gamma)} = (\alpha+i\gamma)(-\beta-i\delta) + (\beta+i\delta)(\alpha+i\gamma),$$
since $\overline{-\beta+i\delta} = -\beta-i\delta$ and $\overline{\alpha-i\gamma} = \alpha+i\gamma$. Factoring the common factor,
$$c_1 \cdot c_2 = (\alpha+i\gamma)\left[(-\beta-i\delta) + (\beta+i\delta)\right] = 0.$$
The columns are orthonormal, so $A$ is unitary.
