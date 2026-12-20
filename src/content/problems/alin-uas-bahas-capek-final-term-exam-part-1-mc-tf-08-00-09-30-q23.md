---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q23"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 23
question_label: "23"
points: 1
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$b$ can be represented as linear combination of column vectors of $A$.'
  - key: 'b'
    text: 'The solution of SLE and the solution of its normal system are the same'
  - key: 'c'
    text: 'Augmented matrix and coefficients matrix of the SPL has the same nullity'
  - key: 'd'
    text: '$b$ is in $\operatorname{Coll}(A)$.'
correct_choice: 'c'
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 9)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 9)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed key is not visible: the selected answer b is marked incorrect, and the discussion annotation highlights c."
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given that $Ax = b$ is consistent, the statement that may be INCORRECT is ...

a. $b$ can be represented as linear combination of column vectors of $A$.

b. The solution of SLE and the solution of its normal system are the same

c. Augmented matrix and coefficients matrix of the SPL has the same nullity

d. $b$ is in $\operatorname{Coll}(A)$.

## Hint

Compare the number of columns of $A$ and of the augmented matrix $[A \mid b]$ when $b$ lies in the column space.

## Solution

Consistency of $Ax = b$ means exactly that $b$ is a linear combination of the columns of $A$, that is $b \in \operatorname{Coll}(A)$, so a and d are correct.

For b: when $b \in \operatorname{Coll}(A)$, the solution sets of $Ax = b$ and of the normal system $A^{T}Ax = A^{T}b$ coincide, both being $x_{p} + \operatorname{Null}(A)$. So b is correct.

For c: the augmented matrix $[A \mid b]$ has one column more than $A$ and the same rank (because $b \in \operatorname{Coll}(A)$), so by rank-nullity its nullity is one larger:

$$\operatorname{nullity}([A \mid b]) = \operatorname{nullity}(A) + 1.$$

For example with $A = I_{2}$ and $b = (1,1)^{T}$, the nullity of $A$ is $0$ and the nullity of $[A \mid b]$ is $1$. Hence c is the incorrect statement.

## Rubric Notes

Moodle review: Question 23, Incorrect, Mark 0.00 out of 1.00. The selected answer b was marked wrong. The document does not print the key. The discussion annotation on page 9 highlights c.

