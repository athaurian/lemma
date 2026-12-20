---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q33"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 33
question_label: "33"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'True'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 12)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 12)"
has_diagram: false
has_illegible: false
---

## Problem

Geometric multiplicity of an eigen value is less than or equal to its algebraic multiplicity for any matrix $A$.

## Hint

The geometric multiplicity is the dimension of an eigenspace, and each eigenvector of an eigenvalue counts as one factor in the characteristic polynomial.

## Solution

For an eigenvalue $\lambda$ of an $n \times n$ matrix with algebraic multiplicity $k$, there are $\operatorname{GM}(\lambda) = \dim \operatorname{Null}(A - \lambda I)$ independent eigenvectors. Any basis of the eigenspace can be extended to a basis in which $A$ is block upper triangular with $\lambda$ repeated at least $\operatorname{GM}(\lambda)$ times on the diagonal, so the characteristic polynomial contains the factor $(\lambda - t)^{\operatorname{GM}(\lambda)}$. Hence

$$\operatorname{GM}(\lambda) \le \operatorname{AM}(\lambda).$$

The statement is true.

## Rubric Notes

Moodle review: Question 33, Correct, Mark 1.00 out of 1.00. Accepted answer: True.

