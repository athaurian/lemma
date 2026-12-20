---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q26"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 26
question_label: "26"
points: 1
language: "en"
topics:
  - "vector-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Eigen space of a matrix'
  - key: 'b'
    text: 'Solution set of a homogenous SLE'
  - key: 'c'
    text: 'The set of all eigen vectors corresponding to one eigen value'
  - key: 'd'
    text: 'Kernel of a linear operation in Euclidean space'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 10)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 10)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

These are vector spaces that serves as a null space of a matrix, except ....

a. Eigen space of a matrix

b. Solution set of a homogenous SLE

c. The set of all eigen vectors corresponding to one eigen value

d. Kernel of a linear operation in Euclidean space

## Hint

Every subspace contains the zero vector. Does the set of eigenvectors of one eigenvalue contain it?

## Solution

An eigenspace $E_{\lambda} = \{x : Ax = \lambda x\}$ is a null space (of $A - \lambda I$), and the solution set of a homogeneous system and the kernel of a linear operation are null spaces as well.

The set of all eigenvectors corresponding to one eigenvalue excludes the zero vector, so it is not closed under addition or scalar multiplication and is not a vector space. Its span, the eigenspace $E_{\lambda}$, is the actual null space. Hence c is the exception.

## Rubric Notes

Moodle review: Question 26, Correct, Mark 1.00 out of 1.00. Accepted answer: The set of all eigen vectors corresponding to one eigen value.

