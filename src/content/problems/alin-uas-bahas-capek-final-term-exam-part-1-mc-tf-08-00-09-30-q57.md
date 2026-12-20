---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q57"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 57
question_label: "57"
points: 1
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto a - b + c - d$'
  - key: 'b'
    text: '$T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto 0$'
  - key: 'c'
    text: '$T(A) = \det(A)$'
  - key: 'd'
    text: '$T : A \mapsto \operatorname{trace}(A)$'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 19)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 19)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given function $T$ that maps $2 \times 2$ matrix to the set of real number, an example of a non linear transformation is....

a. $T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto a - b + c - d$

b. $T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto 0$

c. $T(A) = \det(A)$

d. $T : A \mapsto \operatorname{trace}(A)$

## Hint

Test additivity with the identity matrix. A linear map must satisfy $T(A + B) = T(A) + T(B)$.

## Solution

The maps in a, b, and d are linear functionals: they are combinations of the entries ($a - b + c - d$), constant zero, or the sum of the diagonal entries.

The determinant is not linear:

$$\det(I + I) = \det(2I) = 4 \neq \det(I) + \det(I) = 2.$$

So c is the non linear transformation.

## Rubric Notes

Moodle review: Question 57, Correct, Mark 1.00 out of 1.00. Accepted answer: $T(A) = \det(A)$.

