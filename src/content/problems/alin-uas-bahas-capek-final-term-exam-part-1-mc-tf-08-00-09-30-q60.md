---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q60"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 60
question_label: "60"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\operatorname{Range}(T) = R^{2}$'
  - key: 'b'
    text: 'Geometric multiplicity of eigen value $2$ is $1$'
  - key: 'c'
    text: 'Eigen space $E_{2} = R^{2}$'
  - key: 'd'
    text: 'Eigen value $(T) = 2$'
correct_choice: 'b'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 20)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 20)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

These are properties of linear operator dilation with factor $2$ in $R^{2}$, except..

a. $\operatorname{Range}(T) = R^{2}$

b. Geometric multiplicity of eigen value $2$ is $1$

c. Eigen space $E_{2} = R^{2}$

d. Eigen value $(T) = 2$

## Hint

Dilation by $2$ is $T(x) = 2x$. Every nonzero vector is an eigenvector.

## Solution

For $T(x) = 2x$:

- a. $T$ is invertible, so $\operatorname{Range}(T) = R^{2}$.
- c. Every $x \in R^{2}$ satisfies $Tx = 2x$, so $E_{2} = R^{2}$.
- d. The only eigenvalue is $2$.
- b. Since $E_{2} = R^{2}$, the geometric multiplicity of $2$ is $\dim E_{2} = 2$, not $1$ (and the algebraic multiplicity is also $2$).

Option b is the exception.

## Rubric Notes

Moodle review: Question 60, Correct, Mark 1.00 out of 1.00. Accepted answer: Geometric multiplicity of eigen value $2$ is $1$.