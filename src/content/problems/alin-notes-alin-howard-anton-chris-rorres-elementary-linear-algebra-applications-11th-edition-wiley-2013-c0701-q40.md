---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q40.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 727 / book p. 713)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-13, a series of web pages constitutes a slide show. Each page has one or more of the following navigation buttons, each of which is a link to another web page in the webgraph, as described: NEXT (go to next slide/page), PREVIOUS (go to previous slide/page), FIRST (go to first slide/page).

Draw the directed graph for each example and construct its transition matrix, assuming no damping. Then find the normalized eigenvector corresponding to the eigenvalue 1, which determines the ranks of the slides.

Slide show with 5 slides in which Slide 1 contains a NEXT button, Slide 2 contains NEXT and PREVIOUS buttons, Slide 3 contains NEXT, PREVIOUS, and FIRST buttons, Slide 4 contains NEXT, PREVIOUS, and FIRST buttons, Slide 5 contains PREVIOUS and FIRST buttons.

## Hint

List the edges button by button (see the solution), then solve $B\mathbf{x} = \mathbf{x}$.

## Solution

The directed edges, slide by slide, are:

- Slide 1: $1 \to 2$
- Slide 2: $2 \to 3$, $2 \to 1$
- Slide 3: $3 \to 4$, $3 \to 2$, $3 \to 1$
- Slide 4: $4 \to 5$, $4 \to 3$, $4 \to 1$
- Slide 5: $5 \to 4$, $5 \to 1$

Hence
$$B = \begin{bmatrix} 0 & 1/2 & 1/3 & 1/3 & 1/2 \\ 1 & 0 & 1/3 & 0 & 0 \\ 0 & 1/2 & 0 & 1/3 & 0 \\ 0 & 0 & 1/3 & 0 & 1/2 \\ 0 & 0 & 0 & 1/3 & 0 \end{bmatrix}.$$
Solving $B\mathbf{x} = \mathbf{x}$ gives the normalized eigenvector
$$\mathbf{x} = \begin{bmatrix} 3/10 \\ 13/35 \\ 3/14 \\ 3/35 \\ 1/35 \end{bmatrix} \approx \begin{bmatrix} 0.300 \\ 0.371 \\ 0.214 \\ 0.086 \\ 0.029 \end{bmatrix}.$$
so the ranking of the slides is $2 > 1 > 3 > 4 > 5$.
