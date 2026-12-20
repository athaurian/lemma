---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 0
question_label: "TF(f)"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

(f) If $A$ is a square matrix whose minors are all zero, then $\det(A) = 0$.

## Hint

Every cofactor is a signed minor. Expand along any row.

## Solution

Every cofactor is of the form $C_{ij} = (-1)^{i+j} M_{ij}$, so if all minors are zero then all cofactors are zero. Expanding along, say, the first row,
$$\det(A) = \sum_{j=1}^{n} a_{1j} C_{1j} = \sum_{j=1}^{n} a_{1j} \cdot 0 = 0.$$

The statement is **True**.
