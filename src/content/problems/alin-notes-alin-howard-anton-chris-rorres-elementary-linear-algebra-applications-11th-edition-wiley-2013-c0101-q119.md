---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 0
question_label: "TF(e)"
language: "en"
topics:
  - "determinants"
difficulty: 1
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

(e) The number obtained by a cofactor expansion of a matrix $A$ is independent of the row or column chosen for the expansion.

## Hint

Recall the theorem that justifies cofactor expansion.

## Solution

A standard theorem of determinants states that for every square matrix $A$,
$$\det(A) = \sum_{j=1}^{n} a_{ij} C_{ij} \quad \text{for every } i,$$
and
$$\det(A) = \sum_{i=1}^{n} a_{ij} C_{ij} \quad \text{for every } j.$$
That is, expanding along any row or any column always produces the same number, $\det(A)$.

The statement is **True**.
