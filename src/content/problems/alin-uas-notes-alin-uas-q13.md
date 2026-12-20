---
id: "alin-uas-notes-alin-uas-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 13
question_label: "Latihan (b)"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah setiap elemen ruang eigen merupakan vektor eigen?

## Hint

Check the zero vector: it always belongs to $E_\lambda$, but an eigenvector must be nonzero.

## Solution

No (tidak).

The eigenspace $E_\lambda = \operatorname{Null}(A - \lambda I)$ always contains the zero vector, since $(A - \lambda I)\bar{0} = \bar{0}$. But an eigenvector is by definition a **nonzero** vector $\bar{x}$ with $A\bar{x} = \lambda\bar{x}$.

So the correct statement is: every nonzero element of $E_\lambda$ is an eigenvector, but $E_\lambda$ also contains $\bar{0}$, which is not an eigenvector. Equivalently, the set of eigenvectors for $\lambda$ is $E_\lambda \setminus \{\bar{0}\}$.