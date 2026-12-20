---
id: "alin-quiz-04-undated-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 16
question_label: "16"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: '$Coll(A) \cap Null(A^T) = \{\mathbf{0}\}$ merupakan subruang $R^n$'
  - key: "b"
    text: '$Null(A^T)^{\perp} = Row(A^T)$ merupakan subruang $R^m$'
  - key: "c"
    text: 'Semua jawaban lainnya SALAH'
  - key: "d"
    text: '$Coll(A)^{\perp}$ merupakan himpunan semua solusi SPL $A\mathbf{x} = \mathbf{0}$'
correct_choice: "b"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Diberikan matriks $A$ berordo $m \times n$, maka pernyataan berikut ini yang benar adalah...

## Hint

Use the fundamental subspaces theorem: $Null(A^T) = Coll(A)^{\perp}$ in $R^m$, and $Null(A) = Row(A)^{\perp}$ in $R^n$.

## Solution

For $A$ of order $m \times n$: $Coll(A) \subseteq R^m$, $Null(A^T) \subseteq R^m$, $Null(A) \subseteq R^n$, $Row(A) \subseteq R^n$.

- **b.** In $R^m$, $Null(A^T) = Coll(A)^{\perp}$, so $Null(A^T)^{\perp} = Coll(A)^{\perp\perp} = Coll(A) = Row(A^T)$. This is a subspace of $R^m$. **True**.
- **a.** The intersection is $\{\mathbf{0}\}$: if $\mathbf{y} = A\mathbf{x}$ and $A^T\mathbf{y} = \mathbf{0}$, then $\|A\mathbf{x}\|^2 = \mathbf{x}^T A^T A \mathbf{x} = \mathbf{x}^T A^T \mathbf{y} = 0$, so $\mathbf{y} = \mathbf{0}$. But it is a subspace of $R^m$, not of $R^n$ (unless $m = n$).
- **d.** $Coll(A)^{\perp} = Null(A^T)$, while the solutions of $A\mathbf{x} = \mathbf{0}$ form $Null(A) \subseteq R^n$. Different space.
- **c.** False because b is true.

The correct statement is **b**.
