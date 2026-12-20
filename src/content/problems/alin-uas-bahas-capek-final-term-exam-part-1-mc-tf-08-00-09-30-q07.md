---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q07"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 7
question_label: "7"
points: 1
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Rank(A) = 2 and nullity(A) = 2'
  - key: 'b'
    text: 'Rank(A) = 1 and nullity(A) = 3'
  - key: 'c'
    text: 'Rank(A) = 0 and nullity(A) = 3'
  - key: 'd'
    text: 'Rank(A) = 3 and nullity(A) = 1'
correct_choice: 'a'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 4)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given $A = \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 4 & 0 & 0 & 0 \end{pmatrix}$, the CORRECT statement is...

a. Rank(A) = 2 and nullity(A) = 2

b. Rank(A) = 1 and nullity(A) = 3

c. Rank(A) = 0 and nullity(A) = 3

d. Rank(A) = 3 and nullity(A) = 1

## Hint

Row-reduce $A$ and count the pivots. The nullity is the number of columns minus the rank.

## Solution

The rows $r_{1} = (2,2,2,2)$ and $r_{2} = (0,2,2,2)$ are not multiples of each other, and

$$r_{3} = (4,0,0,0) = 2r_{1} - 2r_{2}.$$

So the row space has dimension $2$, that is, $\operatorname{Rank}(A) = 2$. By rank-nullity,

$$\operatorname{nullity}(A) = 4 - 2 = 2.$$

## Rubric Notes

Moodle review: Question 7, Correct, Mark 1.00 out of 1.00. Accepted answer: Rank(A) = 2 and nullity(A) = 2.

