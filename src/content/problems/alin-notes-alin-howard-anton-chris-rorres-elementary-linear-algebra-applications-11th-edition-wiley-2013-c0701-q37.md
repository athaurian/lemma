---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q37.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 727 / book p. 713)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-13, a series of web pages constitutes a slide show. Each page has one or more of the following navigation buttons, each of which is a link to another web page in the webgraph, as described: NEXT (go to next slide/page), PREVIOUS (go to previous slide/page), FIRST (go to first slide/page).

Draw the directed graph for each example and construct its transition matrix, assuming no damping. Then find the normalized eigenvector corresponding to the eigenvalue 1, which determines the ranks of the slides.

Slide show with 4 slides in which Slide 1 contains a NEXT button, Slide 2 contains NEXT and PREVIOUS buttons, Slide 3 contains NEXT, PREVIOUS, and FIRST buttons, Slide 4 contains PREVIOUS and FIRST buttons.

## Hint

List the directed edges button by button, then divide each column of the adjacency matrix by its number of outgoing links. Solve $B\mathbf{x} = \mathbf{x}$.

## Solution

The directed edges are $1 \to 2$, $2 \to 3$, $2 \to 1$, $3 \to 4$, $3 \to 2$, $3 \to 1$, $4 \to 3$, $4 \to 1$. Hence
$$B = \begin{bmatrix} 0 & 1/2 & 1/3 & 1/2 \\ 1 & 0 & 1/3 & 0 \\ 0 & 1/2 & 0 & 1/2 \\ 0 & 0 & 1/3 & 0 \end{bmatrix}.$$
Solving $B\mathbf{x} = \mathbf{x}$:
$$\begin{aligned} x_1 &= \frac{1}{2}x_2+\frac{1}{3}x_3+\frac{1}{2}x_4 \\ x_2 &= x_1+\frac{1}{3}x_3 \\ x_3 &= \frac{1}{2}x_2+\frac{1}{2}x_4 \\ x_4 &= \frac{1}{3}x_3 \end{aligned}$$
From $x_4 = t$ we get $x_3 = 3t$, then $x_2 = 5t$ and $x_1 = 4t$. The sum is $13t$, so the normalized eigenvector is
$$\mathbf{x} = \begin{bmatrix} 4/13 \\ 5/13 \\ 3/13 \\ 1/13 \end{bmatrix}.$$
