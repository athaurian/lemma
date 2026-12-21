---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 172
question_label: "5.3 Exercise 21"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q172.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–22, each matrix $C$ has form (15). Theorem 5.3.7 implies that $C$ is the product of a scaling matrix with factor $|\lambda|$ and a rotation matrix with angle $\phi$. Find $|\lambda|$ and $\phi$ for which $-\pi < \phi \le \pi$.

21. $$C = \begin{bmatrix} 1 & \sqrt{3} \\ -\sqrt{3} & 1 \end{bmatrix}$$

## Hint

For $C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$ the eigenvalues are $a \pm bi$, so $|\lambda| = \sqrt{a^2 + b^2}$ and $\phi$ is the argument of $a + bi$.

## Solution

Here $a = 1$ and $b = -\sqrt{3}$. The eigenvalues are $\lambda = 1 \pm \sqrt{3}i$, so

$$|\lambda| = \sqrt{1^2 + (-\sqrt{3})^2} = \sqrt{4} = 2.$$

The angle satisfies $\cos\phi = a/|\lambda| = 1/2$ and $\sin\phi = b/|\lambda| = -\sqrt{3}/2$, so $\phi = -\pi/3$.

Thus $|\lambda| = 2$ and $\phi = -\pi/3$, and indeed

$$C = \begin{bmatrix} 1 & \sqrt{3} \\ -\sqrt{3} & 1 \end{bmatrix} = 2\begin{bmatrix} \cos(-\pi/3) & -\sin(-\pi/3) \\ \sin(-\pi/3) & \cos(-\pi/3) \end{bmatrix}.$$
