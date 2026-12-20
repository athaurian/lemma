---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q35"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 35
question_label: "35"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$A$ is diagonalizable'
  - key: 'b'
    text: '$A$ has inverse'
  - key: 'c'
    text: 'Geometric multiplicity of each eigen value equals its algebraic multiplicity'
  - key: 'd'
    text: 'Algebraic multiplicity of each eigen values is 1.'
correct_choice: 'b'
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 12)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 12)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The Moodle key accepted b as the exception, but with eigenvalues 1, -1, -2 the determinant is 2, so A is invertible. Every option is actually true and the item has no valid exception."
---

## Problem

If matrix $A$ of size $3 \times 3$ has eigen values $1$, $-1$ dan $-2$, then we can conclude these, except...

a. $A$ is diagonalizable

b. $A$ has inverse

c. Geometric multiplicity of each eigen value equals its algebraic multiplicity

d. Algebraic multiplicity of each eigen values is 1.

## Hint

Three distinct eigenvalues have algebraic multiplicity 1 each. What does that say about the geometric multiplicities, the determinant, and diagonalizability?

## Solution

The matrix is $3 \times 3$ with three distinct eigenvalues, so each has algebraic multiplicity $1$. Since $1 \le \operatorname{GM} \le \operatorname{AM}$, each geometric multiplicity is also $1$, the matrix is diagonalizable, and

$$\det(A) = 1 \cdot (-1) \cdot (-2) = 2 \neq 0,$$

so $A$ is invertible. All four options are therefore true, and the item has no valid exception.

## Rubric Notes

Moodle review: Question 35, Correct, Mark 1.00 out of 1.00. Accepted answer: $A$ has inverse (b).

[Verification Note: with eigenvalues $1, -1, -2$ the determinant is $2$, so $A$ is invertible and option b is true like the others. The key likely assumed a zero eigenvalue, which is not what the source prints.]

