---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q64.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

7. Let $T_A : R^3 \to R^3$ be multiplication by the orthogonal matrix in Exercise 5. Find $T_A(\mathbf{x})$ for the vector $\mathbf{x} = (-2, 3, 5)$, and confirm that $\|T_A(\mathbf{x})\| = \|\mathbf{x}\|$ relative to the Euclidean inner product on $R^3$.

## Hint

Compute $A\mathbf{x}$ and compare norms.

## Solution

With $A$ from Exercise 5,
$$A\mathbf{x} = \begin{bmatrix} \frac{4}{5} & 0 & -\frac{3}{5} \\ -\frac{9}{25} & \frac{4}{5} & -\frac{12}{25} \\ \frac{12}{25} & \frac{3}{5} & \frac{16}{25} \end{bmatrix}\begin{bmatrix} -2 \\ 3 \\ 5 \end{bmatrix} = \begin{bmatrix} -\frac{23}{5} \\ \frac{18}{25} \\ \frac{101}{25} \end{bmatrix}.$$
Then
$$\|A\mathbf{x}\|^2 = \frac{529}{25} + \frac{324}{625} + \frac{10201}{625} = \frac{13225+324+10201}{625} = \frac{23750}{625} = 38,$$
which equals $\|\mathbf{x}\|^2 = 4 + 9 + 25 = 38$.
