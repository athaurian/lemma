---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

26. Prove that a $2 \times 2$ orthogonal matrix $A$ has only one of two possible forms:
$$A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \quad \text{or} \quad A = \begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix}$$
where $0 \le \theta < 2\pi$. [Hint: Start with a general $2 \times 2$ matrix $A$, and use the fact that the column vectors form an orthonormal set in $R^2$.]

## Hint

Write the first column as $(\cos\theta, \sin\theta)$, then determine the second column from orthonormality.

## Solution

Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, so the columns are $\mathbf{c}_1 = (a,c)$ and $\mathbf{c}_2 = (b,d)$. Since $\mathbf{c}_1$ is a unit vector, there is a $\theta$ with $a = \cos\theta$ and $c = \sin\theta$.

Now $\mathbf{c}_2$ is a unit vector orthogonal to $\mathbf{c}_1$, so it is one of the two vectors $\pm(-\sin\theta, \cos\theta)$. If $\mathbf{c}_2 = (-\sin\theta, \cos\theta)$, then
$$A = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$
If $\mathbf{c}_2 = (\sin\theta, -\cos\theta)$, then
$$A = \begin{bmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{bmatrix}.$$
These are the only possibilities.
