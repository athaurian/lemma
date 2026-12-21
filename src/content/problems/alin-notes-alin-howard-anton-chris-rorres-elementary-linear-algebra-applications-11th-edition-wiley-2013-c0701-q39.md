---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q39.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 727 / book p. 713)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-13, a series of web pages constitutes a slide show. Each page has one or more of the following navigation buttons, each of which is a link to another web page in the webgraph, as described: NEXT (go to next slide/page), PREVIOUS (go to previous slide/page), FIRST (go to first slide/page).

Draw the directed graph for each example and construct its transition matrix, assuming no damping. Then find the normalized eigenvector corresponding to the eigenvalue 1, which determines the ranks of the slides.

Slide show with $n$ slides in which Slide 1 contains a NEXT button, Slides 2 to $n-1$ contain PREVIOUS and NEXT buttons, Slide $n$ contains a PREVIOUS button.

## Hint

The graph is a path $1 \leftrightarrow 2 \leftrightarrow \cdots \leftrightarrow n$. The stationary vector of a random walk on a path is proportional to the degrees $(1, 2, 2, \ldots, 2, 1)$.

## Solution

The directed edges are $1 \to 2$, $n \to n-1$, and $i \to i-1$, $i \to i+1$ for $2 \le i \le n-1$. The transition matrix is
$$B = \begin{bmatrix} 0 & 1/2 & 0 & \cdots & 0 & 0 \\ 1 & 0 & 1/2 & \cdots & 0 & 0 \\ 0 & 1/2 & 0 & \cdots & 0 & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots & \vdots \\ 0 & 0 & 0 & \cdots & 0 & 1 \\ 0 & 0 & 0 & \cdots & 1/2 & 0 \end{bmatrix}.$$
Try $\mathbf{x} = (1, 2, 2, \ldots, 2, 1)^T$. The first equation reads $x_1 = \frac{1}{2}x_2 = 1$. For $2 \le i \le n-1$, $x_i = x_{i-1}\cdot\frac{1}{2} + x_{i+1}\cdot\frac{1}{2} = 1+1 = 2$. And $x_n = \frac{1}{2}x_{n-1} = 1$. All equations hold. The entries sum to $2(n-1)$, so the normalized eigenvector is
$$\mathbf{x} = \frac{1}{2(n-1)}\begin{bmatrix} 1 \\ 2 \\ 2 \\ \vdots \\ 2 \\ 1 \end{bmatrix}.$$
