---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q05"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 5
question_label: "5"
points: 1
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\operatorname{Nullity}(A) = 6$'
  - key: 'b'
    text: '$\operatorname{Nullity}(A) \ge 3$'
  - key: 'c'
    text: '$\operatorname{Nullity}(A) < 3$'
  - key: 'd'
    text: '$\operatorname{Nullity}(A) = 4$'
correct_choice: 'b'
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The discussion annotation reads 'idk, soal aneh' and concludes nullity(A) = 3 on the drawing."
---

## Problem

If the size of matrix $A$ is $4 \times 7$, then the statement that is always true is...

a. $\operatorname{Nullity}(A) = 6$

b. $\operatorname{Nullity}(A) \ge 3$

c. $\operatorname{Nullity}(A) < 3$

d. $\operatorname{Nullity}(A) = 4$

## Hint

Use rank-nullity: the rank of $A$ cannot exceed its number of rows.

## Solution

For a $4 \times 7$ matrix, $\operatorname{rank}(A) \le \min(4, 7) = 4$, so by rank-nullity,

$$\operatorname{nullity}(A) = 7 - \operatorname{rank}(A) \ge 7 - 4 = 3.$$

So $\operatorname{Nullity}(A) \ge 3$ is always true. The other options are not forced: a lower rank gives a larger nullity, so none of a, c, or d holds for every $4 \times 7$ matrix.

## Rubric Notes

Moodle review: Question 5, Incorrect, Mark 0.00 out of 1.00. The selected answer $\operatorname{Nullity}(A) \ge 3$ was rejected.

[Verification Note: for a $4 \times 7$ matrix, $\operatorname{rank}(A) \le 4$ gives $\operatorname{Nullity}(A) \ge 3$ by rank-nullity, so the rejected answer is in fact always true. The Moodle key appears to be wrong.]

