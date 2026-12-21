---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q38.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 727 / book p. 713)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-13, a series of web pages constitutes a slide show. Each page has one or more of the following navigation buttons, each of which is a link to another web page in the webgraph, as described: NEXT (go to next slide/page), PREVIOUS (go to previous slide/page), FIRST (go to first slide/page).

Draw the directed graph for each example and construct its transition matrix, assuming no damping. Then find the normalized eigenvector corresponding to the eigenvalue 1, which determines the ranks of the slides.

Slide show with $n$ slides in which Slide 1 contains a NEXT button, Slides 2 to $n-1$ contain NEXT and FIRST buttons, Slide $n$ contains a FIRST button.

## Hint

The edges are $1 \to 2$, $i \to i+1$ and $i \to 1$ for $2 \le i \le n-1$, and $n \to 1$. Solve $B\mathbf{x} = \mathbf{x}$ by noting $x_2 = x_1$ and $x_i = \frac{1}{2}x_{i-1}$ for $i \ge 3$.

## Solution

The directed edges are $1 \to 2$, $i \to i+1$ and $i \to 1$ for $i = 2, \ldots, n-1$, and $n \to 1$. The transition matrix is
$$B = \begin{bmatrix} 0 & 1/2 & 1/2 & \cdots & 1/2 & 1 \\ 1 & 0 & 0 & \cdots & 0 & 0 \\ 0 & 1/2 & 0 & \cdots & 0 & 0 \\ 0 & 0 & 1/2 & \cdots & 0 & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots & \vdots \\ 0 & 0 & 0 & \cdots & 1/2 & 0 \end{bmatrix}.$$
For $B\mathbf{x} = \mathbf{x}$: $x_2 = x_1$, $x_i = \frac{1}{2}x_{i-1}$ for $i = 3, \ldots, n$, and
$$x_1 = \frac{1}{2}(x_2+x_3+\cdots+x_{n-1})+x_n,$$
which holds automatically for these values. Hence
$$\mathbf{x} \propto \begin{bmatrix} 1 \\ 1 \\ 1/2 \\ 1/4 \\ \vdots \\ 1/2^{n-2} \end{bmatrix},$$
and since the entries sum to $1 + 2\left( 1-2^{-(n-1)} \right) = 3-2^{2-n}$, the normalized eigenvector is
$$\mathbf{x} = \frac{1}{3-2^{2-n}}\begin{bmatrix} 1 \\ 1 \\ 1/2 \\ 1/4 \\ \vdots \\ 1/2^{n-2} \end{bmatrix}.$$
For example, when $n = 6$ this gives $\frac{1}{47}(16, 16, 8, 4, 2, 1)^T$.
