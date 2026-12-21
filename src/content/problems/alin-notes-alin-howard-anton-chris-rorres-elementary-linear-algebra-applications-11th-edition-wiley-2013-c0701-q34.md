---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 6
question_label: "6"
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

A dangling page (one with no outgoing links) can be dealt with by inserting virtual links to all of the pages in the webgraph, including itself. How does this change the adjacency matrix and the transition matrix for any damping factor $\delta$?

## Hint

The column of a dangling page is zero in the adjacency matrix. Virtual links make that column all ones, and dividing by the number of links makes it uniform. Compare with what the damping term already contributes.

## Solution

In the adjacency matrix $A$, the column of a dangling page consists entirely of zeros. Inserting virtual links to every page, including itself, replaces that column by a column of ones.

Consequently, in the transition matrix $B$ the dangling column becomes $1/n$ in every entry: the page now has $n$ outgoing links, each chosen with probability $1/n$. (The other columns are unchanged.)

With damping,
$$M = \delta B + \frac{1-\delta}{n}J,$$
so the dangling column of $M$ is
$$\delta\cdot\frac{1}{n} + \frac{1-\delta}{n} = \frac{1}{n}$$
in every entry, whatever the damping factor $\delta$ is. Thus a dangling page spreads its probability uniformly over the whole webgraph, and $M$ becomes a genuine transition matrix with no zero column.
