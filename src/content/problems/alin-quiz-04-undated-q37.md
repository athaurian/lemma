---
id: "alin-quiz-04-undated-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 37
question_label: "37"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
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
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

  - "The printed notation ebt(A) = I is nonstandard. It is read as det(A) = 1 (equivalently det(A) != 0), under which A is invertible and the statement is true. The item needs review if another reading was intended."

---

## Problem

$A$ adalah matriks persegi berukuran $n \times n$. Jika $ebt(A) = I$, maka $Null(A)^{\perp} = R^n$

## Hint

For a square matrix, a nonzero determinant means invertibility. What is the null space of an invertible matrix, and what is its orthogonal complement?

## Solution

Reading $ebt(A) = I$ as $\det(A) = 1$: the determinant is nonzero, so $A$ is invertible and

$$Null(A) = \{\mathbf{0}\}.$$

In $R^n$, $\{\mathbf{0}\}^{\perp} = R^n$: every vector is orthogonal to the zero vector. Hence $Null(A)^{\perp} = R^n$, and the statement is **True**.

(If $ebt(A)$ were meant literally as some other quantity that can vanish while $A$ is singular, the conclusion could fail, so the reading above is recorded in the audit notes.)
