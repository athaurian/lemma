---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q04"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 4
question_label: "4"
points: 1
language: "en"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Under-determined means fewer equations than unknowns: if $A$ is $m \\times n$, then $m < n$."
---

## Problem

If $Ax = 0$ is an under-determined homogenous SLE, then $\operatorname{nullity}(A)$ must be positive.

## Hint

Rank-nullity theorem: $\operatorname{rank}(A) + \operatorname{nullity}(A)$ equals the number of columns.

## Solution

Let $A$ be $m \times n$ with $m < n$. Since $\operatorname{rank}(A) \le m$,

$$\operatorname{nullity}(A) = n - \operatorname{rank}(A) \ge n - m > 0.$$

So the homogeneous system has nontrivial solutions and the statement is **True**.

## Rubric Notes

Moodle review: Question 4, Correct, Mark 1.00 out of 1.00. Accepted answer: True.
