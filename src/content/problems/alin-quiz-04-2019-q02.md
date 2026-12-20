---
id: "alin-quiz-04-2019-q02"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Nilai dan Vektor Eigen (19/20 Genap)"
paper_slug: "alin-quiz-04-2019"
question_number: 2
question_label: "2"
points: 2.86
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 4 Nilai dan Vektor Eigen 19／20 Genap.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The scanned page is cut off below the statement, so the Select one options are not visible. Every question in this quiz uses the same True/False format."
---

## Problem

Vektor $\mathbf{a}$, $\mathbf{b}$, dan $\mathbf{c}$ merupakan vektor-vektor eigen dari $A$ yang bersesuaian dengan nilai eigen yang sama, yaitu $k$. Maka setiap kombinasi linear $\mathbf{a}$, $\mathbf{b}$, dan $\mathbf{c}$ (yang tidak nol) merupakan vektor eigen yang bersesuaian dengan $k$.

## Hint

The eigenspace $E_k$ is a subspace, so it is closed under linear combinations.

## Solution

Since $\mathbf{a}, \mathbf{b}, \mathbf{c} \in E_k$, where $E_k = \{\mathbf{x} : A\mathbf{x} = k\mathbf{x}\}$, any linear combination $\mathbf{u} = \alpha \mathbf{a} + \beta \mathbf{b} + \gamma \mathbf{c}$ satisfies

$$A\mathbf{u} = \alpha A\mathbf{a} + \beta A\mathbf{b} + \gamma A\mathbf{c} = \alpha k\mathbf{a} + \beta k\mathbf{b} + \gamma k\mathbf{c} = k\mathbf{u}.$$

If $\mathbf{u} \neq \mathbf{0}$, this says exactly that $\mathbf{u}$ is an eigenvector with eigenvalue $k$. The statement is true.