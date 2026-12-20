---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q29"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 29
question_label: "29"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'True'
verification: "self-derived"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 11)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 11)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed key is not visible. Moodle marked the answer True as incorrect, but the mathematics says the statement is true."
  - "The discussion annotation reads Coll(A) = Row(A) = R^7."
---

## Problem

If the characteristic equation of $A$ is $(\lambda - 1)(\lambda + 2)^{3}(\lambda + 1)(\lambda - 2)^{2} = 0$, then $\operatorname{Coll}(A) = R^{7}$.

## Hint

The roots are the eigenvalues. A matrix is invertible exactly when none of them is zero.

## Solution

The characteristic polynomial has degree $1 + 3 + 1 + 2 = 7$, so $A$ is $7 \times 7$. Its eigenvalues are $1$, $-2$, $-1$, and $2$, none of which is $0$. Hence $\det(A) \neq 0$, $A$ is invertible, and

$$\operatorname{Coll}(A) = R^{7}.$$

The statement is true.

## Rubric Notes

Moodle review: Question 29, Incorrect, Mark 0.00 out of 1.00. The selected answer True was marked wrong.

[Verification Note: no root of the characteristic equation is $0$, so $A$ is invertible and $\operatorname{Coll}(A) = R^{7}$. The Moodle key is wrong.]

