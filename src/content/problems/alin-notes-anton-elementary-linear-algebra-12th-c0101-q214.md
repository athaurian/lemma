---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q214"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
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
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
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
