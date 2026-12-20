---
id: "alin-uas-laras-rangkuman-uts-dan-uas-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Rangkuman UTS dan UAS Aljabar Linear"
paper_slug: "alin-uas-laras-rangkuman-uts-dan-uas"
question_number: 1
question_label: "Contoh Soal"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: "A"
    text: '$Ax = 0$ mempunyai tak hingga banyak solusi'
  - key: "B"
    text: 'Determinan dari $\operatorname{EBT}(A)$ adalah nol'
  - key: "C"
    text: '$A$ mempunyai 2 kolom identik'
  - key: "D"
    text: '$\operatorname{Trace}(A) = 0$'
correct_choice: "D"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/[Laras] Rangkuman UTS dan UAS.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten summary notes by Tengku Laras Mahalayati (NPM 2206081641); no academic year, term, or point weights are printed, so those fields are Unknown or null."
  - "The source prints 'Ans: (D)' with red annotations next to option (A); that is the student's own answer, not an official rubric, so the entry is self-derived."
---

## Problem

Contoh Soal: Matriks $A$ yg mempunyai sifat berikut ini mungkin mempunyai inverse, yaitu...

(A) $Ax = 0$ mempunyai tak hingga banyak solusi

(B) Determinan dari $\operatorname{EBT}(A)$ adalah nol

(C) $A$ mempunyai 2 kolom identik

(D) $\operatorname{Trace}(A) = 0$

## Hint

For a square matrix, invertible is equivalent to: $Ax = 0$ has only the trivial solution, $\det(A) \neq 0$, and the columns are linearly independent. Check which option is compatible with those equivalences.

## Solution

The answer is **(D)**.

For a square matrix $A$, invertibility is equivalent to each of the following:

- $Ax = 0$ has only the trivial solution
- $\det(A) \neq 0$
- the columns of $A$ are linearly independent

Checking the options:

- **(A)** If $Ax = 0$ has a nonzero solution, then $A$ has a nontrivial null space, which means $A$ is not invertible.
- **(B)** $\operatorname{EBT}(A)$ is a row echelon form obtained from $A$ by elementary row operations, which only multiply the determinant by nonzero factors. If $\det(\operatorname{EBT}(A)) = 0$, then $\det(A) = 0$, which means $A$ is not invertible.
- **(C)** Two identical columns are linearly dependent, which means $\det(A) = 0$ and $A$ is not invertible.
- **(D)** $\operatorname{Trace}(A) = 0$ does not prevent invertibility: $A = \operatorname{diag}(1,-1)$ has trace $0$ and $\det(A) = -1 \neq 0$.

Only (D) is compatible with $A$ having an inverse, which agrees with the answer written in the source.
