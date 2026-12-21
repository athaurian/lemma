---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q83.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 33"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 315
    excerpt: "Prove: If $\\lambda$ is an eigenvalue of an invertible matrix $A$ and $x$ is a corresponding eigenvector, then $1/\\lambda$ is an eigenvalue of $A^{-1}$ and $x$ is a corresponding eigenvector."
  - kind: problem
    label: "Exercise 34"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 315
    excerpt: "Prove: If $\\lambda$ is an eigenvalue of $A$, $x$ is a corresponding eigenvector, and $s$ is a scalar, then $\\lambda-s$ is an eigenvalue of $A-sI$ and $x$ is a corresponding eigenvector."
has_diagram: false
---

## Problem

36. Find the eigenvalues and bases for the eigenspaces of

$$A=\begin{bmatrix}-2&2&3\\-2&3&2\\-4&2&5\end{bmatrix}$$

and then use Exercises 33 and 34 to find the eigenvalues and bases for the eigenspaces of

(a) $A^{-1}$ (b) $A-3I$ (c) $A+2I$

## Hint

First compute $\det(\lambda I-A)$, then reuse the eigenvectors of $A$: $A^{-1}$ has eigenvalues $1/\lambda$, and $A-sI$ has eigenvalues $\lambda-s$.

## Solution

The characteristic polynomial is

$$\det(\lambda I-A)=\begin{vmatrix}\lambda+2&-2&-3\\2&\lambda-3&-2\\4&-2&\lambda-5\end{vmatrix}=\lambda^3-6\lambda^2+11\lambda-6=(\lambda-1)(\lambda-2)(\lambda-3),$$

so the eigenvalues of $A$ are $\lambda=1,2,3$.

- $\lambda=1$: $A-I=\begin{bmatrix}-3&2&3\\-2&2&2\\-4&2&4\end{bmatrix}$, and a basis for the eigenspace is $\left\{\begin{bmatrix}1\\0\\1\end{bmatrix}\right\}$.
- $\lambda=2$: $A-2I=\begin{bmatrix}-4&2&3\\-2&1&2\\-4&2&3\end{bmatrix}$, and a basis for the eigenspace is $\left\{\begin{bmatrix}1\\2\\0\end{bmatrix}\right\}$.
- $\lambda=3$: $A-3I=\begin{bmatrix}-5&2&3\\-2&0&2\\-4&2&2\end{bmatrix}$, and a basis for the eigenspace is $\left\{\begin{bmatrix}1\\1\\1\end{bmatrix}\right\}$.

(a) Since $A$ is invertible (none of its eigenvalues is $0$), Exercise 33 says that $A^{-1}$ has eigenvalues $1/\lambda$, with the same eigenvectors. So the eigenvalues are $1$, $1/2$, $1/3$, with corresponding bases $\left\{\begin{bmatrix}1\\0\\1\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}1\\2\\0\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}1\\1\\1\end{bmatrix}\right\}$.

(b) By Exercise 34 with $s=3$, $A-3I$ has eigenvalues $\lambda-3$, with the same eigenvectors. So the eigenvalues are $-2$, $-1$, $0$, with corresponding bases $\left\{\begin{bmatrix}1\\0\\1\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}1\\2\\0\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}1\\1\\1\end{bmatrix}\right\}$.

(c) By Exercise 34 with $s=-2$, $A+2I$ has eigenvalues $\lambda+2$, with the same eigenvectors. So the eigenvalues are $3$, $4$, $5$, with corresponding bases $\left\{\begin{bmatrix}1\\0\\1\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}1\\2\\0\end{bmatrix}\right\}$, $\left\{\begin{bmatrix}1\\1\\1\end{bmatrix}\right\}$.
