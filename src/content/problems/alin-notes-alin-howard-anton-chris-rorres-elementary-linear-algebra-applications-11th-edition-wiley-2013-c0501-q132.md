---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 538 / book p. 524)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the symmetric matrix
\[A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.\]
Discuss the behavior of the power sequence
\[\mathbf{x}_0, \ \mathbf{x}_1, \ \dots, \ \mathbf{x}_k, \ \dots\]
with Euclidean scaling for a general nonzero vector $\mathbf{x}_0$. What is it about the matrix that causes the observed behavior?

## Hint

Compute the eigenvalues of $A$ and what $A$ does to a vector $(a,b)$.

## Solution

Let $\mathbf{x}_0 = (a,b) \neq (0,0)$. Since $A(a,b) = (b,a)$ and $\lVert A\mathbf{x}_0 \rVert = \lVert \mathbf{x}_0 \rVert$, the normalized iterate is
\[\mathbf{x}_1 = \frac{1}{\sqrt{a^2+b^2}}\begin{bmatrix} b \\ a \end{bmatrix}.\]
Applying $A$ again swaps the entries back, so (up to the normalizing factor, which is now absorbed)
\[\mathbf{x}_2 = \frac{1}{\sqrt{a^2+b^2}}\begin{bmatrix} a \\ b \end{bmatrix} = \mathbf{x}_1 \text{ swapped back}.\]
More exactly, if $\mathbf{x}_0$ is a unit vector, then $\mathbf{x}_1 = (b,a)$ and $\mathbf{x}_2 = (a,b) = \mathbf{x}_0$. The sequence has period two: it alternates between $(a,b)$ and $(b,a)$ and converges only if $a = b$ (or $a = -b$ with an alternating sign pattern).

The cause is that $A$ has eigenvalues $\lambda_1 = 1$ and $\lambda_2 = -1$, whose absolute values are equal. Neither is dominant, so the power method has no single eigenvalue to converge to. The negative eigenvalue $-1$ makes the direction flip at every step, which produces the oscillation.
