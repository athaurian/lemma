---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q35.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 726 / book p. 712)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose a webgraph has only two pages and each page has a link to the other.

(a) Without damping (Alice's strategy), find the eigenvalues of the transition matrix and the eigenvector for the eigenvalue 1. Show that if the initial page state vector is $\mathbf{x}^{(0)} = [1\ 0]^T$, the iteration scheme $\mathbf{x}^{(k)} = B\mathbf{x}^{(k-1)}$ does not converge. However, show that the fractional page count converges to $[1/2\ 1/2]^T$.

(b) With damping $\delta$ in $[0, 1)$ (Bob's strategy), find the eigenvalues of the transition matrix and the eigenvector for the eigenvalue 1. Show that for any initial page state vector $\mathbf{x}^{(0)}$ the iteration scheme $\mathbf{x}^{(k)} = M\mathbf{x}^{(k-1)}$ converges. Do this by finding an explicit expression for $M^{k}$ for $k = 1, 2, \ldots$.

## Hint

For two pages linking to each other, $B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. The fractional page count is the running average of the iterates. With damping, $M = \delta B + \frac{1-\delta}{2}J$ has eigenvalues $1$ and $-\delta$.

## Solution

(a) The transition matrix is
$$B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},$$
with characteristic polynomial $\lambda^2-1$, so the eigenvalues are $1$ and $-1$. The eigenvector for $\lambda = 1$ is $[1\ 1]^T$ (normalized: $[1/2\ 1/2]^T$).

Starting from $\mathbf{x}^{(0)} = [1\ 0]^T$,
$$\mathbf{x}^{(1)} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad \mathbf{x}^{(2)} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad \mathbf{x}^{(3)} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \ldots$$
so the iterates alternate and do not converge.

The fractional page count is the running average
$$\frac{1}{k+1}\sum_{j=0}^{k}\mathbf{x}^{(j)},$$
which for the alternating sequence tends to $\frac{1}{2}\left( \begin{bmatrix} 1 \\ 0 \end{bmatrix} + \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right) = \begin{bmatrix} 1/2 \\ 1/2 \end{bmatrix}$.

(b) With damping,
$$M = \delta B + \frac{1-\delta}{2}J = \frac{1}{2}\begin{bmatrix} 1-\delta & 1+\delta \\ 1+\delta & 1-\delta \end{bmatrix},$$
with eigenvalues $1$ and $-\delta$. The eigenvector for $\lambda = 1$ is again $[1\ 1]^T$ (normalized: $[1/2\ 1/2]^T$).

Write $M = P+\frac{\delta}{2}K$ with $P = \frac{1}{2}J$ and $K = \begin{bmatrix} -1 & 1 \\ 1 & -1 \end{bmatrix}$. Then $P^2 = P$, $PK = KP = 0$, and $K^2 = -2K$, so $K^{k} = (-2)^{k-1}K$ and induction on $k$ gives
$$M^{k} = \frac{1}{2}\begin{bmatrix} 1+(-\delta)^{k} & 1-(-\delta)^{k} \\ 1-(-\delta)^{k} & 1+(-\delta)^{k} \end{bmatrix}.$$
Because $|-\delta| < 1$, $(-\delta)^k \to 0$ and
$$M^{k} \to \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}.$$
Therefore for any initial state vector $\mathbf{x}^{(0)}$,
$$\mathbf{x}^{(k)} = M^{k}\mathbf{x}^{(0)} \to \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}\mathbf{x}^{(0)} = \frac{1}{2}\begin{bmatrix} x^{(0)}_1+x^{(0)}_2 \\ x^{(0)}_1+x^{(0)}_2 \end{bmatrix} = \begin{bmatrix} 1/2 \\ 1/2 \end{bmatrix},$$
so the scheme converges.
