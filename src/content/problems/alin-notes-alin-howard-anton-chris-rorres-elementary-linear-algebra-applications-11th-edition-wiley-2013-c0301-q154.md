---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q154.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19–22, each matrix $C$ has form (15). Theorem 5.3.7 implies that $C$ is the product of a scaling matrix with factor $|\lambda|$ and a rotation matrix with angle $\varphi$. Find $|\lambda|$ and $\varphi$ for which $-\pi < \varphi \le \pi$.

20. $C = \begin{bmatrix} 0 & 5 \\ -5 & 0 \end{bmatrix}$

## Hint

A matrix of form (15) is $C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$ with eigenvalues $\lambda = a \pm bi$. The scaling factor is $|\lambda| = \sqrt{a^2 + b^2}$ and $\varphi$ is the argument of $a + bi$.

## Solution

Here $a = 0$ and $-b = 5$, so $b = -5$, the eigenvalues are $\lambda = \pm 5i$, and

$$|\lambda| = \sqrt{0^2 + 5^2} = 5.$$

The angle $\varphi$ is the angle from the positive $x$-axis to the point $(a, b) = (0, -5)$, so $\varphi = -\pi/2$. Indeed,

$$|\lambda|\begin{bmatrix} \cos\varphi & -\sin\varphi \\ \sin\varphi & \cos\varphi \end{bmatrix} = 5\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 5 \\ -5 & 0 \end{bmatrix} = C.$$
