---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q13"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 13
question_label: "13"
points: 1
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Column vector of $A$ forms an orthogonal basis'
  - key: 'b'
    text: '$\operatorname{Null}(A)$ is orthogonal complement of $\operatorname{Null}(A^{T})$'
  - key: 'c'
    text: '$\operatorname{Null}(A) = \{0\}$'
  - key: 'd'
    text: '$\operatorname{Row}(A^{T}) = \operatorname{Row}(A)$'
correct_choice: 'b'
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 6)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 6)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed key is not visible: the selected answer d is marked incorrect, and the discussion annotation highlights b."
  - "Option a is also not true for a general invertible matrix (its columns are a basis, not an orthogonal one). The question is ambiguous, b follows the discussion annotation."
---

## Problem

If $A$ is an invertible $n \times n$ matrix, then the INCORRECT statement is...

a. Column vector of $A$ forms an orthogonal basis

b. $\operatorname{Null}(A)$ is orthogonal complement of $\operatorname{Null}(A^{T})$

c. $\operatorname{Null}(A) = \{0\}$

d. $\operatorname{Row}(A^{T}) = \operatorname{Row}(A)$

## Hint

For an invertible matrix the null space is trivial. Recall that the orthogonal complement of $\operatorname{Null}(M)$ is the row space of $M$.

## Solution

If $A$ is invertible then $\operatorname{Null}(A) = \{0\}$ (option c is correct), and also $\operatorname{Null}(A^{T}) = \{0\}$. The orthogonal complement of $\{0\}$ is the whole space $R^{n}$, so

$$\operatorname{Null}(A^{T})^{\perp} = R^{n} \neq \{0\} = \operatorname{Null}(A),$$

which makes option b incorrect. Option d is correct: $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A) = R^{n} = \operatorname{Row}(A)$.

Option a is also not guaranteed for a general invertible matrix: its columns form a basis, but not necessarily an orthogonal one. The discussion annotation marks b as the answer.

## Rubric Notes

Moodle review: Question 13, Incorrect, Mark 0.00 out of 1.00. The selected answer d was marked wrong. The document does not print the key. The discussion annotation on page 6 highlights b with the note $\operatorname{Row}(A) = [\operatorname{Null}(A)]^{\perp}$.

