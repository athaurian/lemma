---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q22"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 22
question_label: "22"
points: 1
language: "en"
topics:
  - "linear-systems"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'The set of rows in $A$ forms a basis of $R^{n}$.'
  - key: 'b'
    text: 'Equation $Ax = 0$ has infinitely many solutions'
  - key: 'c'
    text: 'If $f : R^{n} \longrightarrow R^{n}$ dan $f(x) = Ax$, then $\operatorname{Range}(f) = R^{n} - \{0\}$.'
  - key: 'd'
    text: 'Multiplication of all eigen values of $A$ is zero.'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 9)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 9)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

If $A$ is a square matrix such that SLE $Ax = b$ is consistent for all $b \in R^{n}$, then

a. The set of rows in $A$ forms a basis of $R^{n}$.

b. Equation $Ax = 0$ has infinitely many solutions

c. If $f : R^{n} \longrightarrow R^{n}$ dan $f(x) = Ax$, then $\operatorname{Range}(f) = R^{n} - \{0\}$.

d. Multiplication of all eigen values of $A$ is zero.

## Hint

Solvability for every right-hand side forces the column space to be all of $R^{n}$.

## Solution

If $Ax = b$ is solvable for every $b$, then the column space of $A$ is $R^{n}$, so $A$ is invertible and its $n$ rows are linearly independent, hence a basis of $R^{n}$: option a is correct.

The others fail: $Ax = 0$ has only the trivial solution (b is false), the range of $f$ is $R^{n}$ and contains $0$ (c is false), and the product of the eigenvalues is $\det(A) \neq 0$ (d is false).

## Rubric Notes

Moodle review: Question 22, Correct, Mark 1.00 out of 1.00. Accepted answer: The set of rows in $A$ forms a basis of $R^{n}$.

