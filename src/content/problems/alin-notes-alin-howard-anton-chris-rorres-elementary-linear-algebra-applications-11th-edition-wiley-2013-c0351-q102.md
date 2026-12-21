---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 52
question_label: "T3"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q102.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 369 / book p. 355)"
rubric_files: []
has_diagram: false
---

## Problem

T3. Let the vector space $M_{33}$ have the standard inner product and let

$$\mathbf{u} = U = \begin{bmatrix} 1 & -2 & 3 \\ -2 & 4 & 1 \\ 3 & 1 & 0 \end{bmatrix} \text{ and } \mathbf{v} = V = \begin{bmatrix} 2 & -1 & 0 \\ 1 & 4 & 3 \\ 1 & 0 & 2 \end{bmatrix}$$

(a) Use Formula (8) to compute

$$\langle \mathbf{u}, \mathbf{v} \rangle, \quad \|\mathbf{u}\|, \quad \|\mathbf{v}\|.$$

(b) Verify that the identities in Exercises 44 and 45 hold for the vectors $\mathbf{u}$ and $\mathbf{v}$.

## Hint

Formula (8) is $\langle U, V \rangle = \operatorname{tr}(U^T V)$, the sum of the entrywise products. For (b) compare $\langle U, V \rangle$ with $\frac{1}{4}\|U + V\|^2 - \frac{1}{4}\|U - V\|^2$ and check the parallelogram law.

## Solution

(a) By Formula (8), $\langle U, V \rangle = \operatorname{tr}(U^T V) = \sum_{i,j} u_{ij}v_{ij}$:
$$\langle \mathbf{u}, \mathbf{v} \rangle = (1)(2) + (-2)(-1) + (3)(0) + (-2)(1) + (4)(4) + (1)(3) + (3)(1) + (1)(0) + (0)(2) = 2 + 2 + 0 - 2 + 16 + 3 + 3 + 0 + 0 = 24.$$
$$\|\mathbf{u}\|^2 = 1 + 4 + 9 + 4 + 16 + 1 + 9 + 1 + 0 = 45, \qquad \|\mathbf{u}\| = \sqrt{45} = 3\sqrt{5},$$
$$\|\mathbf{v}\|^2 = 4 + 1 + 0 + 1 + 16 + 9 + 1 + 0 + 4 = 36, \qquad \|\mathbf{v}\| = 6.$$

(b) Here
$$U + V = \begin{bmatrix} 3 & -3 & 3 \\ -1 & 8 & 4 \\ 4 & 1 & 2 \end{bmatrix}, \qquad U - V = \begin{bmatrix} -1 & -1 & 3 \\ -3 & 0 & -2 \\ 2 & 1 & -2 \end{bmatrix},$$
so $\|U + V\|^2 = 9 + 9 + 9 + 1 + 64 + 16 + 16 + 1 + 4 = 129$ and $\|U - V\|^2 = 1 + 1 + 9 + 9 + 0 + 4 + 4 + 1 + 4 = 33$.

Identity of Exercise 44: $\frac{1}{4}(129) - \frac{1}{4}(33) = \frac{96}{4} = 24 = \langle \mathbf{u}, \mathbf{v} \rangle$.

Identity of Exercise 45: $129 + 33 = 162$ and $2(45) + 2(36) = 90 + 72 = 162$. Both identities hold.
