---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q80.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, evaluate the determinant of the given matrix. If the matrix is invertible, use Equation (2) to find its inverse.

$$\begin{bmatrix} \sqrt{2} & \sqrt{6} \\ 4 & \sqrt{3} \end{bmatrix}$$

## Hint

For a $2 \times 2$ matrix, $\det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$. Use $\sqrt{2}\sqrt{3} = \sqrt{6}$.

## Solution

The determinant is

$$\det(A) = \sqrt{2}\sqrt{3} - \sqrt{6} \cdot 4 = \sqrt{6} - 4\sqrt{6} = -3\sqrt{6}.$$

Since $-3\sqrt{6} \neq 0$, $A$ is invertible, and Equation (2) gives

$$A^{-1} = \frac{1}{-3\sqrt{6}} \begin{bmatrix} \sqrt{3} & -\sqrt{6} \\ -4 & \sqrt{2} \end{bmatrix} = \begin{bmatrix} -\frac{\sqrt{2}}{6} & \frac{1}{3}  \frac{2\sqrt{6}}{9} & -\frac{\sqrt{3}}{9} \end{bmatrix},$$

using $\frac{\sqrt{3}}{3\sqrt{6}} = \frac{\sqrt{2}}{6}$, $\frac{4}{3\sqrt{6}} = \frac{2\sqrt{6}}{9}$ and $\frac{\sqrt{2}}{3\sqrt{6}} = \frac{\sqrt{3}}{9}$.
