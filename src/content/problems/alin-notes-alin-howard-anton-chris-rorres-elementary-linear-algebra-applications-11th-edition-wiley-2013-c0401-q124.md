---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 34
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q124.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 431 / book p. 417)"
rubric_files: []
has_diagram: false
---

## Problem

T2. For the given matrix $A$, find orthonormal bases for the eigenspaces of $A$, and use those basis vectors to construct an orthogonal matrix $P$ for which $P^TAP$ is diagonal.
$$A = \begin{bmatrix} -4 & 2 & -2 \\ 2 & -7 & 4 \\ -2 & 4 & -7 \end{bmatrix}$$

## Hint

The eigenvalues are $-12$ and $-3$ (double). Orthonormalize the eigenspace basis for $-3$ with Gram-Schmidt.

## Solution

The characteristic polynomial is $(\lambda + 3)^2(\lambda + 12)$, so the eigenvalues are $-12$ and $-3$ (multiplicity 2).

For $\lambda = -12$, an eigenvector is $\frac{1}{3}(1,-2,2)$.
For $\lambda = -3$, a basis of the eigenspace is $(2,1,0)$, $(-2,0,1)$, and Gram-Schmidt gives the orthonormal pair $\frac{1}{\sqrt{5}}(2,1,0)$, $\frac{1}{3\sqrt{5}}(-2,4,5)$.

Hence
$$P = \begin{bmatrix} \frac{1}{3} & \frac{2}{\sqrt{5}} & -\frac{2}{3\sqrt{5}} \\ -\frac{2}{3} & \frac{1}{\sqrt{5}} & \frac{4}{3\sqrt{5}} \\ \frac{2}{3} & 0 & \frac{5}{3\sqrt{5}} \end{bmatrix}, \qquad P^TAP = \begin{bmatrix} -12 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & -3 \end{bmatrix}.$$
