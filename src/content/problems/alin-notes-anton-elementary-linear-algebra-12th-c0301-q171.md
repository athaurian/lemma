---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 171
question_label: "5.3 Exercise 20"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q171.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–22, each matrix $C$ has form (15). Theorem 5.3.7 implies that $C$ is the product of a scaling matrix with factor $|\lambda|$ and a rotation matrix with angle $\phi$. Find $|\lambda|$ and $\phi$ for which $-\pi < \phi \le \pi$.

20. $$C = \begin{bmatrix} 0 & 5 \\ -5 & 0 \end{bmatrix}$$

## Hint

For $C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$ the eigenvalues are $a \pm bi$, so $|\lambda| = \sqrt{a^2 + b^2}$ and $\phi$ is the argument of $a + bi$.

## Solution

Here $a = 0$ and $b = -5$. The eigenvalues are $\lambda = \pm 5i$, so

$$|\lambda| = \sqrt{0^2 + (-5)^2} = 5.$$

The angle satisfies $\cos\phi = a/|\lambda| = 0$ and $\sin\phi = b/|\lambda| = -1$, so $\phi = -\pi/2$.

Thus $|\lambda| = 5$ and $\phi = -\pi/2$, and indeed

$$C = \begin{bmatrix} 0 & 5 \\ -5 & 0 \end{bmatrix} = 5\begin{bmatrix} \cos(-\pi/2) & -\sin(-\pi/2) \\ \sin(-\pi/2) & \cos(-\pi/2) \end{bmatrix}.$$
