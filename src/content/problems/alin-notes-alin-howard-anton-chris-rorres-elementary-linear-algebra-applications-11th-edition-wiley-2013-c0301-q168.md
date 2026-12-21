---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

34. It follows from Theorem 5.3.7 that the eigenvalues of the rotation matrix

$$R_\varphi = \begin{bmatrix} \cos\varphi & -\sin\varphi \\ \sin\varphi & \cos\varphi \end{bmatrix}$$

are $\lambda = \cos\varphi \pm i\sin\varphi$. Prove that if $\mathbf{x}$ is an eigenvector corresponding to either eigenvalue, then $\operatorname{Re}(\mathbf{x})$ and $\operatorname{Im}(\mathbf{x})$ are orthogonal and have the same length. [Note: This implies that $P = [\operatorname{Re}(\mathbf{x}) \mid \operatorname{Im}(\mathbf{x})]$ is a real scalar multiple of an orthogonal matrix.]

## Hint

Write $\mathbf{x} = (z_1, z_2)^T$, use $R_\varphi\mathbf{x} = \lambda\mathbf{x}$ to relate $z_1$ and $z_2$, and then write $z_1 = p + qi$.

## Solution

Let $\mathbf{x} = (z_1, z_2)^T \ne \mathbf{0}$ be an eigenvector for $\lambda = \cos\varphi + i\sin\varphi$. The equation $R_\varphi\mathbf{x} = \lambda\mathbf{x}$ is the system

$$(\cos\varphi - \lambda)z_1 - \sin\varphi\, z_2 = 0, \qquad \sin\varphi\, z_1 + (\cos\varphi - \lambda)z_2 = 0.$$

Since $\cos\varphi - \lambda = -i\sin\varphi$, the first equation is $-i\sin\varphi\, z_1 - \sin\varphi\, z_2 = 0$. If $\sin\varphi \ne 0$, then $z_2 = -iz_1$. Writing $z_1 = p + qi$ gives

$$z_2 = -i(p + qi) = q - pi,$$

so $\operatorname{Re}(\mathbf{x}) = (p, q)$ and $\operatorname{Im}(\mathbf{x}) = (q, -p)$. Then

$$\operatorname{Re}(\mathbf{x})\cdot\operatorname{Im}(\mathbf{x}) = pq - qp = 0, \qquad \|\operatorname{Re}(\mathbf{x})\| = \sqrt{p^2 + q^2} = \|\operatorname{Im}(\mathbf{x})\|.$$

For $\lambda = \cos\varphi - i\sin\varphi$ we have $\cos\varphi - \lambda = i\sin\varphi$, so $z_2 = iz_1 = -q + pi$ and $\operatorname{Re}(\mathbf{x}) = (p, -q)$, $\operatorname{Im}(\mathbf{x}) = (q, p)$, which again gives $\operatorname{Re}(\mathbf{x})\cdot\operatorname{Im}(\mathbf{x}) = 0$ and equal lengths.

When $\sin\varphi = 0$ the eigenvalues $\pm 1$ are real and the assertion can fail for an arbitrary eigenvector (for $\varphi = 0$ and $\mathbf{x} = (1, 1 + i)$ the vectors $(1, 1)$ and $(0, 1)$ are neither orthogonal nor of equal length), so the claim is understood in the genuinely complex case $\sin\varphi \ne 0$.
