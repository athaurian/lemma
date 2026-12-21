---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

21. Prove that if $ad - bc \neq 0$, then the matrix
$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$$
has a unique $QR$-decomposition $A = QR$, where
$$Q = \frac{1}{\sqrt{a^2+c^2}}\begin{bmatrix} a & -c \\ c & a \end{bmatrix}$$
$$R = \frac{1}{\sqrt{a^2+c^2}}\begin{bmatrix} a^2+c^2 & ab+cd \\ 0 & ad-bc \end{bmatrix}$$

## Hint

Multiply $QR$ out. For uniqueness, note that $Q_2^TQ_1 = R_2R_1^{-1}$ is both orthogonal and upper triangular.

## Solution

First $Q$ is orthogonal: its columns $(a,c)/s$ and $(-c,a)/s$, with $s = \sqrt{a^2+c^2}$, are orthonormal. Multiplying,
$$QR = \frac{1}{s^2}\begin{bmatrix} a & -c \\ c & a \end{bmatrix}\begin{bmatrix} s^2 & ab+cd \\ 0 & ad-bc \end{bmatrix} = \frac{1}{s^2}\begin{bmatrix} as^2 & a(ab+cd)-c(ad-bc) \\ cs^2 & c(ab+cd)+a(ad-bc) \end{bmatrix}.$$
The top-left entry is $a$ and the bottom-left is $c$. The top-right entry is
$$\frac{a^2b + acd - acd + bc^2}{s^2} = \frac{b(a^2+c^2)}{s^2} = b,$$
and the bottom-right is
$$\frac{abc + c^2d + a^2d - abc}{s^2} = \frac{d(a^2+c^2)}{s^2} = d.$$
Hence $QR = A$.

For uniqueness, suppose $A = Q_1R_1 = Q_2R_2$ with $Q_i$ orthogonal and $R_i$ upper triangular with positive diagonal entries. Since $\det A = ad - bc \neq 0$, both $R_i$ are invertible, and
$$Q_2^TQ_1 = R_2R_1^{-1}.$$
The left side is orthogonal and the right side is upper triangular with positive diagonal. An upper triangular orthogonal matrix with positive diagonal must be the identity (its columns are orthogonal unit vectors, and the first column has only its first entry nonzero and positive, and so on). Hence $Q_2^TQ_1 = I$, so $Q_1 = Q_2$ and $R_1 = R_2$.

When $ad - bc < 0$ the second diagonal entry of $R$ above is negative. The unique decomposition with positive diagonal is then obtained by negating the second column of $Q$ and the second row of $R$.
