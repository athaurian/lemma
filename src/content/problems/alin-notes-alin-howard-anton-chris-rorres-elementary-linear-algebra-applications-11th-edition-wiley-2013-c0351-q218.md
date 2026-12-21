---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q218"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q218.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 45-48, we obtained the column vectors of $Q$ by applying the Gram-Schmidt process to the column vectors of $A$. Find a $QR$-decomposition of the matrix $A$.

**48.** $A = \begin{bmatrix} 1 & 2 & 1 \\ 1 & 1 & 1 \\ 0 & 3 & 1 \end{bmatrix}, \quad Q = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{\sqrt{2}}{2\sqrt{19}} & -\frac{3}{\sqrt{19}} \\ \frac{1}{\sqrt{2}} & -\frac{\sqrt{2}}{2\sqrt{19}} & \frac{3}{\sqrt{19}} \\ 0 & \frac{3\sqrt{2}}{\sqrt{19}} & \frac{1}{\sqrt{19}} \end{bmatrix}$

## Hint

If $A = QR$ with $Q$ having orthonormal columns, then multiplying by $Q^{T}$ on the left gives $R = Q^{T}A$. Compute that product.

## Solution

Since the columns of $Q$ are orthonormal, $R = Q^{T}A$, which is upper triangular by construction. Multiplying,
$$R = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} & 0 \\ \frac{\sqrt{2}}{2\sqrt{19}} & -\frac{\sqrt{2}}{2\sqrt{19}} & \frac{3\sqrt{2}}{\sqrt{19}} \\ -\frac{3}{\sqrt{19}} & \frac{3}{\sqrt{19}} & \frac{1}{\sqrt{19}} \end{bmatrix}\begin{bmatrix} 1 & 2 & 1 \\ 1 & 1 & 1 \\ 0 & 3 & 1 \end{bmatrix} = \begin{bmatrix} \sqrt{2} & \frac{3\sqrt{2}}{2} & \sqrt{2} \\ 0 & \frac{\sqrt{38}}{2} & \frac{3\sqrt{38}}{19} \\ 0 & 0 & \frac{\sqrt{19}}{19} \end{bmatrix}.$$
For example, the $(1, 2)$ entry is $\frac{2}{\sqrt{2}} + \frac{1}{\sqrt{2}} = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}$, and the $(2, 2)$ entry is $\frac{2}{\sqrt{38}} - \frac{1}{\sqrt{38}} + \frac{9\sqrt{2}}{\sqrt{19}} = \frac{1}{\sqrt{38}} + \frac{18}{\sqrt{38}} = \frac{19}{\sqrt{38}} = \frac{\sqrt{38}}{2}$. Therefore $A = QR$ with these matrices.
