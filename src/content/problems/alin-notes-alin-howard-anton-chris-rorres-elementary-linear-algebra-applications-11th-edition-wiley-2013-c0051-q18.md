---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that if $A$ has a row of zeros and $B$ is any matrix for which $AB$ is defined, then $AB$ also has a row of zeros.

(b) Find a similar result involving a column of zeros.

## Hint

Look at how each row of $AB$ is formed from a row of $A$ and the rows of $B$, and how each column of $AB$ is formed from a column of $B$.

## Solution

(a) Suppose the $i$th row of $A$ is a row of zeros. The $i$th row of $AB$ is the $i$th row of $A$ times $B$, and each of its entries is $(AB)_{ij}=\sum_k a_{ik}b_{kj}=0$ because every $a_{ik}=0$. Hence the $i$th row of $AB$ is a row of zeros.

(b) The analogous result is: if $B$ has a column of zeros and $AB$ is defined, then $AB$ also has a column of zeros. Indeed the $j$th column of $AB$ equals $A$ times the $j$th column of $B$, and if the $j$th column of $B$ is zero, then that product is zero as well.
