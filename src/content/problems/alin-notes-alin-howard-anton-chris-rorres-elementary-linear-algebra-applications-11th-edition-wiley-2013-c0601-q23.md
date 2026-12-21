---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.9 (Computer Graphics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex109"
question_number: 10
question_label: "T2"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 617 / book p. 603)"
rubric_files: []
has_diagram: false
---

## Problem

A vector $v = (x, y, z)$ is rotated by an angle $\theta$ about an axis having unit vector $(a, b, c)$, thereby forming the rotated vector $v_R = (x_R, y_R, z_R)$. It can be shown that
$$\begin{bmatrix} x_R \\ y_R \\ z_R \end{bmatrix} = R(\theta) \begin{bmatrix} x \\ y \\ z \end{bmatrix}$$
with
$$R(\theta) = \cos(\theta) \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} + (1 - \cos(\theta)) \begin{bmatrix} a \\ b \\ c \end{bmatrix} \begin{bmatrix} a & b & c \end{bmatrix} + \sin(\theta) \begin{bmatrix} 0 & -c & b \\ c & 0 & -a \\ -b & a & 0 \end{bmatrix}.$$

(a) Use a computer to show that $R(\theta)R(\phi) = R(\theta + \phi)$, and then give a physical reason why this must be so. Depending on the sophistication of the computer you are using, you may have to experiment using different values of $a$, $b$, and $c = \sqrt{1 - a^2 - b^2}$.

(b) Show also that $R^{-1}(\theta) = R(-\theta)$ and give a physical reason why this must be so.

(c) Use a computer to show that $\det(R(\theta)) = +1$.

## Hint

Write $n = (a,b,c)^T$ and $K = \begin{bmatrix} 0 & -c & b \\ c & 0 & -a \\ -b & a & 0 \end{bmatrix}$, so $R(\theta) = \cos\theta\,I + (1-\cos\theta)nn^T + \sin\theta\,K$. For unit $n$ one has $Kn = 0$ and $K^2 = nn^T - I$.

## Solution

Write $n = \begin{bmatrix} a \\ b \\ c \end{bmatrix}$ with $n^Tn = 1$ and $K = \begin{bmatrix} 0 & -c & b \\ c & 0 & -a \\ -b & a & 0 \end{bmatrix}$, so
$$R(\theta) = \cos\theta\,I + (1 - \cos\theta)nn^T + \sin\theta\,K.$$
Two identities are useful: $Kn = 0$ (the cross product $n \times n$) and $K^2 = nn^T - I$. The second follows from the first: for unit $n$, $K^2v = n(n^Tv) - v$ for every $v$.

**(a)** Multiplying and using $K^2 = nn^T - I$,
$$R(\theta)R(\phi) = \left[\cos\theta\cos\phi - \sin\theta\sin\phi\right]I + \left[1 - (\cos\theta\cos\phi - \sin\theta\sin\phi)\right]nn^T + \left[\sin\theta\cos\phi + \cos\theta\sin\phi\right]K.$$
Using the addition formulas $\cos(\theta+\phi) = \cos\theta\cos\phi - \sin\theta\sin\phi$ and $\sin(\theta+\phi) = \sin\theta\cos\phi + \cos\theta\sin\phi$, this is exactly $R(\theta + \phi)$.
Physically, rotating by $\phi$ and then by $\theta$ about the same axis is the same as rotating once by $\theta + \phi$ about that axis. A computer check with sympy for several choices of unit $n$ and angles confirms $R(\theta)R(\phi) = R(\theta+\phi)$.

**(b)** Setting $\phi = -\theta$ in part (a),
$$R(\theta)R(-\theta) = R(\theta - \theta) = R(0) = I,$$
since $\cos 0 = 1$ and $\sin 0 = 0$ make the $nn^T$ and $K$ terms vanish. The same argument gives $R(-\theta)R(\theta) = I$, so $R^{-1}(\theta) = R(-\theta)$.
Physically, undoing a rotation by $\theta$ means rotating back by $\theta$ in the opposite direction, that is, by $-\theta$.

**(c)** Since $K$ is skew-symmetric ($K^T = -K$) and $nn^T$ is symmetric, $R(\theta)$ is a rotation and
$$\det(R(\theta)) = \det\big(R(\theta)^T R(\theta)\big)^{1/2} = 1$$
because rotation preserves lengths and orientation. Directly, the eigenvalues of $R(\theta)$ are $1$ (eigenvector $n$) and $e^{\pm i\theta}$ (on the plane $n^\perp$), so the determinant is $1 \cdot e^{i\theta}e^{-i\theta} = 1$. A computer check with sympy gives $\det(R(\theta)) = 1$ for several values of $n$ and $\theta$.
