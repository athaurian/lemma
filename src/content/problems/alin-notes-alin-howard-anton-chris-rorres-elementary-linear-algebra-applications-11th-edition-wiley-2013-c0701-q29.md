---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q29.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 726 / book p. 712)"
rubric_files: []
has_diagram: true
---

## Problem

Without damping, find the page ranks of the following webgraphs of three pages by determining their normalized eigenvectors for the eigenvalue 1.

![Two webgraphs of three pages, (a) and (b)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q29-fig1.svg)

## Hint

Build the adjacency matrix, divide each column by its number of outgoing links to get the transition matrix $B$, and solve $B\mathbf{x} = \mathbf{x}$ with the entries of $\mathbf{x}$ summing to $1$.

## Solution

(a) The links are $2 \to 1$, $3 \to 2$, $2 \to 3$, $1 \to 3$. Hence
$$B = \begin{bmatrix} 0 & 1/2 & 0 \\ 0 & 0 & 1 \\ 1 & 1/2 & 0 \end{bmatrix}.$$
Solving $B\mathbf{x} = \mathbf{x}$ gives $x_1 = \frac{1}{2}x_2$, $x_2 = x_3$, so $\mathbf{x} \propto (1, 2, 2)$ and the normalized page ranks are
$$\mathbf{x} = \begin{bmatrix} 1/5 \\ 2/5 \\ 2/5 \end{bmatrix}.$$

(b) The links are $2 \to 1$, $2 \to 3$, $1 \to 3$, $3 \to 1$. Hence
$$B = \begin{bmatrix} 0 & 1/2 & 1 \\ 0 & 0 & 0 \\ 1 & 1/2 & 0 \end{bmatrix}.$$
Solving $B\mathbf{x} = \mathbf{x}$ gives $x_2 = 0$ and $x_1 = x_3$, so the normalized page ranks are
$$\mathbf{x} = \begin{bmatrix} 1/2 \\ 0 \\ 1/2 \end{bmatrix}.$$
Page 2 has rank zero because nothing links to it.
