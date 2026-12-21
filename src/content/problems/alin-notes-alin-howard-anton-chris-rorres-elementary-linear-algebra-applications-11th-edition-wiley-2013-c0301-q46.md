---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q46.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
---

## Problem

Let $D_k$, $R_\theta$, and $S_k$ be a dilation of $\mathbb{R}^2$ with factor $k$, a counterclockwise rotation about the origin of $\mathbb{R}^2$ through an angle $\theta$, and a shear of $\mathbb{R}^2$ by a factor $k$, respectively.

(a) Do $D_k$ and $R_\theta$ commute?

(b) Do $R_\theta$ and $S_k$ commute?

(c) Do $D_k$ and $S_k$ commute?

## Hint

Write the standard matrices: $D_k = kI$, $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$, and $S_k = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$. A scalar matrix $kI$ commutes with everything.

## Solution

The standard matrices are

$$D_k = \begin{bmatrix} k & 0 \\ 0 & k \end{bmatrix}, \qquad R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}, \qquad S_k = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}.$$

(a) Yes. $D_k = kI$ is a scalar multiple of the identity, so

$$D_k R_\theta = kR_\theta = R_\theta D_k.$$

(b) Not in general. Direct computation gives

$$R_\theta S_k = \begin{bmatrix} \cos\theta & k\cos\theta - \sin\theta \\ \sin\theta & k\sin\theta + \cos\theta \end{bmatrix}$$

and

$$S_k R_\theta = \begin{bmatrix} \cos\theta + k\sin\theta & -\sin\theta + k\cos\theta \\ \sin\theta & \cos\theta \end{bmatrix},$$

so

$$R_\theta S_k - S_k R_\theta = \begin{bmatrix} -k\sin\theta & 0 \\ 0 & k\sin\theta \end{bmatrix}.$$

The two operators commute exactly when $k\sin\theta = 0$, that is, when $k = 0$ or $\theta$ is a multiple of $\pi$. For example, with $k = 1$ and $\theta = 90^\circ$,

$$R_\theta S_k = \begin{bmatrix} 0 & -1 \\ 1 & 1 \end{bmatrix} \ne \begin{bmatrix} 1 & -1 \\ 1 & 0 \end{bmatrix} = S_k R_\theta.$$

(c) Yes. Again $D_k = kI$, so

$$D_k S_k = kS_k = S_k D_k.$$
