---
id: "alin-quiz-04-2019-q15"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 15
question_label: "15"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 7)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The scanned page is cut off below the statement, so the Select one options are not visible. Every question in this quiz uses the same True/False format."
  - "The printed token reads Coll((A-λI)), possibly a typo for Col. The answer is True under a column-space or a null-space reading."
---

## Problem

$A$ berordo $n \times n$ dan $\mathrm{Coll}((A-\lambda I))$ mempunyai basis terdiri atas $n$ vektor-vektor eigen dari $A$, maka $A$ dapat didiagonalkan.

## Hint

A subspace with a basis of $n$ vectors is all of $R^n$, and a basis of $R^n$ made of eigenvectors is exactly an eigenbasis.

## Solution

If the space $\mathrm{Coll}((A-\lambda I))$ has a basis consisting of $n$ vectors, then it is $n$-dimensional, which means it equals $R^n$. That basis consists of eigenvectors of $A$, so $R^n$ has a basis of eigenvectors and $A$ is diagonalizable. The statement is true. (The printed token is "Coll", presumably the column space "Col". A null-space reading gives the same conclusion, since $\dim \mathrm{Null}(A-\lambda I) = n$ forces $A = \lambda I$.)