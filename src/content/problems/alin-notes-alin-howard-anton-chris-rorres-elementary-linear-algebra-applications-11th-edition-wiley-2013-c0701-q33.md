---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 726 / book p. 712)"
rubric_files: []
has_diagram: false
---

## Problem

Show that iteration scheme $\mathbf{x}^{(k)} = M\mathbf{x}^{(k-1)}$ in Equation (7) with the damping factor $\delta$ can be written as in Equation (9).

## Hint

Multiply $\mathbf{x}^{(k-1)}$ by $M = \delta B + \frac{1-\delta}{n}J$ and use that a state vector has entries summing to $1$.

## Solution

From Equation (8),
$$M = \delta B + \frac{1-\delta}{n}J,$$
where $J$ is the all-ones matrix. Applying $M$ to a state vector $\mathbf{x}^{(k-1)}$ whose entries sum to $1$,
$$M\mathbf{x}^{(k-1)} = \delta B\mathbf{x}^{(k-1)} + \frac{1-\delta}{n}J\mathbf{x}^{(k-1)}.$$
Each row of $J$ has $n$ ones, so every entry of $J\mathbf{x}^{(k-1)}$ is the sum of the entries of $\mathbf{x}^{(k-1)}$, which is $1$. Hence $J\mathbf{x}^{(k-1)} = (1, 1, \ldots, 1)^T$ and
$$\mathbf{x}^{(k)} = \delta B\mathbf{x}^{(k-1)} + \frac{1-\delta}{n}\begin{bmatrix} 1 \\ 1 \\ \vdots \\ 1 \end{bmatrix},$$
which is Equation (9).
