---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

25. If $A$, $B$, and $C$ are $n\times n$ matrices such that $A$ is similar to $B$ and $B$ is similar to $C$, do you think that $A$ must be similar to $C$? Justify your answer.

## Hint

Chain the two similarity relations and multiply the change-of-basis matrices.

## Solution

Yes. Similarity is transitive. By hypothesis there are invertible matrices $P$ and $Q$ with
$$B=P^{-1}AP,\qquad C=Q^{-1}BQ.$$
Substituting the first expression into the second,
$$C=Q^{-1}(P^{-1}AP)Q=(Q^{-1}P^{-1})A(PQ)=(PQ)^{-1}A(PQ).$$
Since $PQ$ is invertible, $A$ is similar to $C$.
