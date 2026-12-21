---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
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

Show that if every page in a webgraph is linked to every other page, then all the pages have the same rank for any damping factor $\delta$ in $[0, 1]$.

## Hint

The transition matrix is $M = \delta B + \frac{1-\delta}{n}J$ with $B = \frac{1}{n-1}(J-I)$ and $J$ the all-ones matrix. Check that the uniform vector is an eigenvector for the eigenvalue $1$.

## Solution

If every page links to every other page, the adjacency matrix has $0$ on the diagonal and $1$ elsewhere, so
$$B = \frac{1}{n-1}(J-I),$$
where $J$ is the $n\times n$ matrix of ones. Then
$$M = \delta B + \frac{1-\delta}{n}J.$$
Let $\mathbf{u} = (1/n)\mathbf{1}$, where $\mathbf{1}$ is the all-ones vector. Since $B\mathbf{1} = \frac{1}{n-1}(n\mathbf{1}-\mathbf{1}) = \mathbf{1}$ and $J\mathbf{1} = n\mathbf{1}$,
$$M\mathbf{u} = \delta B\left(\frac{1}{n}\mathbf{1}\right) + \frac{1-\delta}{n}J\left(\frac{1}{n}\mathbf{1}\right) = \delta\frac{1}{n}\mathbf{1} + \frac{1-\delta}{n}\mathbf{1} = \frac{1}{n}\mathbf{1} = \mathbf{u}.$$
So $\mathbf{u}$ is an eigenvector of $M$ for the eigenvalue $1$ (and it is the unique normalized one, since $M$ is regular for $\delta < 1$). Hence every page has the same rank $1/n$, independent of $\delta$. For $\delta = 1$ all ranks are still equal by symmetry.
