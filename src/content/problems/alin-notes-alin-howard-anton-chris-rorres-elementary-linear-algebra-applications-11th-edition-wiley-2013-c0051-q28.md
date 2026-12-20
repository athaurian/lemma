---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 35
question_label: "35"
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

Prove: If $A$ and $B$ are $n\times n$ matrices, then
$$\operatorname{tr}(A+B)=\operatorname{tr}(A)+\operatorname{tr}(B)$$

## Hint

Write the trace as a sum of diagonal entries and split the sum.

## Solution

By definition,
$$\operatorname{tr}(A+B)=\sum_{i=1}^n (A+B)_{ii}=\sum_{i=1}^n (a_{ii}+b_{ii})=\sum_{i=1}^n a_{ii}+\sum_{i=1}^n b_{ii}=\operatorname{tr}(A)+\operatorname{tr}(B).$$
