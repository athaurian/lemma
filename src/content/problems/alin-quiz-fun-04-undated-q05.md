---
id: "alin-quiz-fun-04-undated-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (pp. 9-10)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (pp. 9-10)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The statement is repeated on pages 9 and 10, with the counterexample on page 10."
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

Jika $D$ adalah hasil diagonalisasi dari $A$, maka $A$ dan $D$ mempunyai vektor-vektor eigen yang sama.

## Hint

Similar matrices share eigenvalues. What happens to an eigenvector $v$ of $D$ when you multiply it by $P$?

## Solution

**Salah** (false). If $A = PDP^{-1}$ and $v$ is an eigenvector of $D$, then $Pv$ is an eigenvector of $A$ for the same eigenvalue, and $Pv \neq v$ in general. Similarity preserves eigenvalues, not eigenvectors.

The source's counterexample is

$$D = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}, \quad v_1 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}, \quad v_2 = \begin{pmatrix} 1 \\ 0 \end{pmatrix},$$

$$A = \begin{bmatrix} 2 & 0 \\ 2 & 1 \end{bmatrix}, \quad v_1 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}, \quad v_2 = \begin{pmatrix} \frac{1}{2} \\ 1 \end{pmatrix}.$$

Both matrices have eigenvalues $2$ and $1$, but the eigenvector for $2$ is $(1,0)$ for $D$ and $(\frac{1}{2},1)$ for $A$ (checked with SymPy).

## Rubric Notes

Official answer (verbatim): Salah.

Official reason (verbatim, math in KaTeX): $A$ dan $D$ bisa mempunyai vektor eigen berbeda meskipun nilai-nilai eigennya sama.
