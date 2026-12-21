---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs

36. Prove that similar matrices have the same trace.

## Hint

Use the cyclic property $\text{tr}(XY)=\text{tr}(YX)$.

## Solution

Let $B=P^{-1}AP$ with $P$ invertible. Using the cyclic property of the trace, $\text{tr}(XY)=\text{tr}(YX)$, with $X=P^{-1}A$ and $Y=P$,
$$\text{tr}(B)=\text{tr}(P^{-1}AP)=\text{tr}((P^{-1}A)P)=\text{tr}(P(P^{-1}A))=\text{tr}(PP^{-1}A)=\text{tr}(A).$$
So similar matrices have the same trace.
