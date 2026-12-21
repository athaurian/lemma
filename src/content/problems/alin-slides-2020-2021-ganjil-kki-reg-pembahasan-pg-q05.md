---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q05"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 5
question_label: "5"
points: 1
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Nullity}(A) = 6$'
  - key: "b"
    text: '$\operatorname{Nullity}(A) \ge 3$'
  - key: "c"
    text: '$\operatorname{Nullity}(A) < 3$'
  - key: "d"
    text: '$\operatorname{Nullity}(A) = 4$'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "Moodle marked the selected answer Nullity(A) >= 3 as Incorrect (0.00/1.00), and the discussion notes 'nullity(A) = 3'. That key appears to be in error: rank(A) <= 4 forces nullity(A) >= 3, with equality only when rank(A) = 4."
---

## Problem

If the size of matrix $A$ is $4 \times 7$, then the statement that is always true is...

a. $\operatorname{Nullity}(A) = 6$

b. $\operatorname{Nullity}(A) \ge 3$

c. $\operatorname{Nullity}(A) < 3$

d. $\operatorname{Nullity}(A) = 4$

## Hint

Apply rank-nullity to a $4 \times 7$ matrix, whose rank is at most 4.

## Solution

For a $4 \times 7$ matrix, $\operatorname{rank}(A) \le \min(4, 7) = 4$, so

$$\operatorname{nullity}(A) = 7 - \operatorname{rank}(A) \ge 7 - 4 = 3.$$

The inequality $\operatorname{Nullity}(A) \ge 3$ is always true (**b**). The other values are not forced: with full row rank the nullity is exactly 3, and it can be 4, 5, 6, or 7 when the rank drops.

## Rubric Notes

Moodle review: Question 5, Incorrect, Mark 0.00 out of 1.00, with the selected answer $\operatorname{Nullity}(A) \ge 3$ crossed out and the handwritten remark 'idk, soal aneh' (idk, weird question). The discussion highlights 'nullity(A) = 3'. Since $\operatorname{nullity}(A) = 3$ is not always true, the printed key and the selected inequality disagree with rank-nullity. The mathematically correct statement is $\operatorname{Nullity}(A) \ge 3$.
