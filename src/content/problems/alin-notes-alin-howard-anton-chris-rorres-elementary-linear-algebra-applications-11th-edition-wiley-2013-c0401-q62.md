---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q62.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

5. In Exercises 5-6, show that the matrix is orthogonal three ways: first by calculating $A^TA$, then by using part (b) of Theorem 7.1.1, and then by using part (c) of Theorem 7.1.1.
$$A = \begin{bmatrix} \frac{4}{5} & 0 & -\frac{3}{5} \\ -\frac{9}{25} & \frac{4}{5} & -\frac{12}{25} \\ \frac{12}{25} & \frac{3}{5} & \frac{16}{25} \end{bmatrix}$$

## Hint

Theorem 7.1.1 says $A$ is orthogonal iff its rows are orthonormal iff its columns are orthonormal.

## Solution

First, a direct computation gives
$$A^TA = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
Second, the rows are
$$\mathbf{r}_1 = \tfrac{1}{25}(20, 0, -15), \quad \mathbf{r}_2 = \tfrac{1}{25}(-9, 20, -12), \quad \mathbf{r}_3 = \tfrac{1}{25}(12, 15, 16).$$
Each has norm 1 ($400+225 = 625$, $81+400+144 = 625$, $144+225+256 = 625$) and $\mathbf{r}_1\cdot\mathbf{r}_2 = -180+180 = 0$, $\mathbf{r}_1\cdot\mathbf{r}_3 = 240-240 = 0$, $\mathbf{r}_2\cdot\mathbf{r}_3 = -108+300-192 = 0$. So the rows are orthonormal.

Third, the columns are
$$\mathbf{c}_1 = \tfrac{1}{25}(20, -9, 12), \quad \mathbf{c}_2 = \tfrac{1}{5}(0, 4, 3), \quad \mathbf{c}_3 = \tfrac{1}{25}(-15, -12, 16).$$
Their norms are 1 ($400+81+144 = 625$, $16+9 = 25$, $225+144+256 = 625$) and $\mathbf{c}_1\cdot\mathbf{c}_2 = -36+36 = 0$, $\mathbf{c}_1\cdot\mathbf{c}_3 = -300+108+192 = 0$, $\mathbf{c}_2\cdot\mathbf{c}_3 = -48+48 = 0$. So the columns are orthonormal as well.
